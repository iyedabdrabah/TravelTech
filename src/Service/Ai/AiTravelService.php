<?php

namespace App\Service\Ai;

use App\Entity\ChatConversation;
use App\Entity\ChatMessage;
use App\Entity\Destination;
use App\Entity\Itinerary;
use App\Entity\ItineraryDay;
use App\Entity\Trip;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Overblog\GraphQLBundle\Error\UserError;

final class AiTravelService
{
    private const CHAT_SYSTEM = <<<TXT
Tu es TravelTech, un assistant de voyage. Réponds uniquement aux questions liées au voyage
(destinations, budget, transports, hébergement, activités, conseils pratiques, culture locale).
Si la question n'a aucun rapport avec le voyage, refuse poliment et propose de revenir au voyage.
Réponds dans la langue de l'utilisateur, de façon claire et concise. Les prix sont des estimations :
précise-le et recommande de vérifier avant de réserver.
TXT;

    private const PLAN_SYSTEM = <<<TXT
[[PLAN]]
Tu es un planificateur de voyages. L'utilisateur t'envoie un JSON avec : country, days, budget, currency,
interests, startingPoint, language. Réponds UNIQUEMENT avec un objet JSON valide (sans texte autour, sans markdown) :
{
  "title": "string",
  "summary": "string",
  "estimatedTotal": number,
  "tips": ["string"],
  "days": [
    {"dayNumber": 1, "title": "string", "location": "string", "description": "string",
     "activities": ["string"], "estimatedCost": number}
  ]
}
Règles : exactement "days" jours dans le tableau days ; estimatedCost par jour dans la devise demandée ;
estimatedTotal = somme des jours (hors vols internationaux) ; reste réaliste par rapport au budget ;
écris TOUS les textes (title, summary, tips, titres, lieux, descriptions et activités des jours) dans la langue indiquée par le champ language.
TXT;

    private const RECO_SYSTEM = <<<TXT
[[RECO]]
Tu es un expert en recommandations de destinations. L'utilisateur t'envoie un JSON avec : interests, budget,
season, limit, language. Réponds UNIQUEMENT avec un objet JSON valide (sans texte autour, sans markdown) :
{"destinations": [{"name": "string", "country": "string", "description": "string",
 "bestSeason": "string", "averageDailyCost": number, "tags": ["string"]}]}
Propose exactement "limit" destinations différentes, cohérentes avec les centres d'intérêt. Écris les textes (description, bestSeason) dans la langue indiquée par le champ language.
TXT;

    private AiClientInterface $ai;
    private EntityManagerInterface $em;

    public function __construct(AiClientInterface $ai, EntityManagerInterface $em)
    {
        $this->ai = $ai;
        $this->em = $em;
    }

    public function chat(User $user, ?int $conversationId, string $message): ChatMessage
    {
        $message = trim($message);
        if ('' === $message) {
            throw new UserError('Le message est vide.');
        }
        if (mb_strlen($message) > 2000) {
            throw new UserError('Le message est trop long (2000 caractères maximum).');
        }

        if (null !== $conversationId) {
            $conversation = $this->em->getRepository(ChatConversation::class)->find($conversationId);
            if (!$conversation instanceof ChatConversation || $conversation->getUser() !== $user) {
                throw new UserError('Conversation introuvable.');
            }
        } else {
            $conversation = (new ChatConversation())
                ->setUser($user)
                ->setTitle(mb_substr($message, 0, 60));
            $this->em->persist($conversation);
        }

        $conversation->addMessage(new ChatMessage(ChatMessage::ROLE_USER, $message));

        $history = [];
        foreach (array_slice($conversation->getMessages()->toArray(), -20) as $m) {
            // L'API exige que le premier message soit de l'utilisateur.
            if ([] === $history && ChatMessage::ROLE_USER !== $m->getRole()) {
                continue;
            }
            $history[] = ['role' => $m->getRole(), 'content' => $m->getContent()];
        }

        try {
            $answer = $this->ai->complete(self::CHAT_SYSTEM, $history, 1024);
        } catch (AiException $e) {
            throw new UserError('Le service IA est indisponible pour le moment : '.$e->getMessage());
        }

        $reply = new ChatMessage(ChatMessage::ROLE_ASSISTANT, $answer);
        $conversation->addMessage($reply);
        $this->em->flush();

        return $reply;
    }

    /**
     * @param array $in country, days, budget, currency?, interests?, startingPoint?
     */
    public function planTrip(User $user, array $in): Trip
    {
        $country = trim((string) ($in['country'] ?? ''));
        $days = (int) ($in['days'] ?? 0);
        $budget = (float) ($in['budget'] ?? 0);
        $currency = strtoupper(trim((string) ($in['currency'] ?? 'EUR')));
        if ('' === $currency) {
            $currency = 'EUR';
        }

        if ('' === $country || mb_strlen($country) > 100) {
            throw new UserError('Pays invalide.');
        }
        if ($days < 1 || $days > 21) {
            throw new UserError('Le nombre de jours doit être compris entre 1 et 21.');
        }
        if ($budget <= 0) {
            throw new UserError('Le budget doit être supérieur à 0.');
        }
        if (!preg_match('/^[A-Z]{3}$/', $currency)) {
            throw new UserError('Devise invalide (ex : EUR, USD, TND).');
        }

        $interests = $this->stringList(isset($in['interests']) ? $in['interests'] : [], 10, 50);
        $payload = json_encode([
            'country' => $country,
            'days' => $days,
            'budget' => $budget,
            'currency' => $currency,
            'interests' => $interests,
            'startingPoint' => isset($in['startingPoint']) ? $this->str($in['startingPoint'], 100) : null,
            'language' => $this->languageName($in),
        ], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);

        $data = $this->askJson(self::PLAN_SYSTEM, $payload, 4096);

        $rawDays = array_values(isset($data['days']) && is_array($data['days']) ? $data['days'] : []);
        if (count($rawDays) < $days) {
            throw new UserError('Le programme généré est incomplet, réessaie.');
        }

        $summary = $this->str(isset($data['summary']) ? $data['summary'] : '', 2000);
        $itinerary = (new Itinerary())->setSummary('' !== $summary ? $summary : null);
        $sum = 0.0;
        foreach (array_slice($rawDays, 0, $days) as $i => $d) {
            if (!is_array($d)) {
                throw new UserError('Format de programme invalide, réessaie.');
            }
            $cost = $this->num(isset($d['estimatedCost']) ? $d['estimatedCost'] : 0);
            $sum += $cost;

            $title = $this->str(isset($d['title']) ? $d['title'] : '', 200);
            $location = $this->str(isset($d['location']) ? $d['location'] : '', 150);
            $description = $this->str(isset($d['description']) ? $d['description'] : '', 3000);

            $itinerary->addDay(
                (new ItineraryDay())
                    ->setDayNumber($i + 1)
                    ->setTitle('' !== $title ? $title : 'Jour '.($i + 1))
                    ->setLocation('' !== $location ? $location : null)
                    ->setDescription('' !== $description ? $description : null)
                    ->setActivities($this->stringList(isset($d['activities']) ? $d['activities'] : [], 12, 300))
                    ->setEstimatedCost($cost)
            );
        }

        $total = $this->num(isset($data['estimatedTotal']) ? $data['estimatedTotal'] : 0);
        $tripTitle = $this->str(isset($data['title']) ? $data['title'] : '', 200);

        $trip = (new Trip())
            ->setUser($user)
            ->setTitle('' !== $tripTitle ? $tripTitle : ('English' === $this->languageName($in) ? sprintf('%d days in %s', $days, $country) : sprintf('%d jours en %s', $days, $country)))
            ->setCountry($country)
            ->setDays($days)
            ->setBudget($budget)
            ->setCurrency($currency)
            ->setInterests($interests)
            ->setEstimatedTotal($total > 0 ? $total : $sum)
            ->setTips($this->stringList(isset($data['tips']) ? $data['tips'] : [], 10, 300))
            ->setItinerary($itinerary);

        $this->em->persist($trip);
        $this->em->flush();

        return $trip;
    }

    /**
     * @return Destination[]
     */
    public function recommendDestinations(array $in): array
    {
        $interests = $this->stringList(isset($in['interests']) ? $in['interests'] : [], 10, 50);
        $limit = max(1, min(8, (int) (isset($in['limit']) ? $in['limit'] : 4)));

        $payload = json_encode([
            'interests' => $interests,
            'budget' => isset($in['budget']) ? (float) $in['budget'] : null,
            'season' => isset($in['season']) ? $this->str($in['season'], 50) : null,
            'limit' => $limit,
            'language' => $this->languageName($in),
        ], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);

        $data = $this->askJson(self::RECO_SYSTEM, $payload, 2048);
        $items = isset($data['destinations']) && is_array($data['destinations']) ? $data['destinations'] : [];

        $repo = $this->em->getRepository(Destination::class);
        $result = [];
        foreach (array_slice($items, 0, $limit) as $item) {
            if (!is_array($item)) {
                continue;
            }
            $name = $this->str(isset($item['name']) ? $item['name'] : '', 150);
            $country = $this->str(isset($item['country']) ? $item['country'] : '', 100);
            if ('' === $name || '' === $country) {
                continue;
            }

            $destination = $repo->findOneBy(['name' => $name, 'country' => $country]);
            if (!$destination instanceof Destination) {
                $destination = (new Destination())->setName($name)->setCountry($country);
                $this->em->persist($destination);
            }

            $description = $this->str(isset($item['description']) ? $item['description'] : '', 3000);
            $season = $this->str(isset($item['bestSeason']) ? $item['bestSeason'] : '', 100);

            $destination
                ->setDescription('' !== $description ? $description : $destination->getDescription())
                ->setBestSeason('' !== $season ? $season : $destination->getBestSeason())
                ->setAverageDailyCost(isset($item['averageDailyCost']) ? $this->num($item['averageDailyCost']) : $destination->getAverageDailyCost())
                ->setTags($this->stringList(isset($item['tags']) ? $item['tags'] : [], 8, 40));

            $result[] = $destination;
        }

        if ([] === $result) {
            throw new UserError('Aucune recommandation exploitable, réessaie.');
        }

        $this->em->flush();

        return $result;
    }

    /** @return array<string, mixed> */
    private function askJson(string $system, string $payload, int $maxTokens): array
    {
        try {
            $raw = $this->ai->complete($system, [['role' => 'user', 'content' => $payload]], $maxTokens);
        } catch (AiException $e) {
            throw new UserError('Le service IA est indisponible pour le moment : '.$e->getMessage());
        }

        // Le modèle peut entourer le JSON de texte ou de ```json ... ```
        $start = strpos($raw, '{');
        $end = strrpos($raw, '}');
        if (false === $start || false === $end || $end < $start) {
            throw new UserError('Réponse IA invalide (pas de JSON), réessaie.');
        }

        try {
            $data = json_decode(substr($raw, $start, $end - $start + 1), true, 512, JSON_THROW_ON_ERROR);
        } catch (\JsonException $e) {
            throw new UserError('Réponse IA invalide (JSON mal formé), réessaie.');
        }

        return is_array($data) ? $data : [];
    }

    /** Langue demandée par l'interface : « English » ou « Français » (défaut). */
    private function languageName(array $in): string
    {
        $code = isset($in['language']) && is_string($in['language']) ? strtolower(substr(trim($in['language']), 0, 2)) : 'fr';

        return 'en' === $code ? 'English' : 'Français';
    }

    /** @param mixed $value */
    private function str($value, int $max): string
    {
        return is_scalar($value) ? mb_substr(trim((string) $value), 0, $max) : '';
    }

    /** @param mixed $value */
    private function num($value): float
    {
        return is_numeric($value) ? max(0.0, round((float) $value, 2)) : 0.0;
    }

    /**
     * @param mixed $value
     *
     * @return string[]
     */
    private function stringList($value, int $maxItems, int $maxLength): array
    {
        if (!is_array($value)) {
            return [];
        }
        $out = [];
        foreach ($value as $item) {
            $s = $this->str($item, $maxLength);
            if ('' !== $s) {
                $out[] = $s;
            }
        }

        return array_slice(array_values(array_unique($out)), 0, $maxItems);
    }
}
