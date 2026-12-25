<?php

namespace App\Service\Ai;

/**
 * Faux client IA pour développer / présenter sans clé API (AI_PROVIDER=mock).
 */
final class MockAiClient implements AiClientInterface
{
    private const CATALOG = [
        ['Istanbul', 'Turquie', 'Ville à cheval entre deux continents : Sainte-Sophie, Mosquée Bleue, Grand Bazar.', 'Avril - Juin', 55, ['histoire', 'culture', 'gastronomie']],
        ['Cappadoce', 'Turquie', 'Paysages lunaires, cheminées de fées et vols en montgolfière.', 'Avril - Octobre', 60, ['nature', 'aventure']],
        ['Rome', 'Italie', 'Colisée, Vatican et fontaines : un musée à ciel ouvert.', 'Avril - Juin', 90, ['histoire', 'culture', 'gastronomie']],
        ['Lisbonne', 'Portugal', 'Tramways, miradouros et pastéis de nata au bord du Tage.', 'Mai - Octobre', 75, ['culture', 'plage', 'gastronomie']],
        ['Marrakech', 'Maroc', 'Médina, souks colorés et jardins Majorelle.', 'Mars - Mai', 50, ['culture', 'gastronomie']],
        ['Antalya', 'Turquie', 'Plages turquoise et vieille ville de Kaleiçi.', 'Mai - Octobre', 65, ['plage', 'nature']],
    ];

    public function complete(string $system, array $messages, int $maxTokens = 1024): string
    {
        $lastMessage = end($messages);
        $last = is_array($lastMessage) ? (string) ($lastMessage['content'] ?? '') : '';

        if (false !== strpos($system, '[[PLAN]]')) {
            return $this->fakePlan($last);
        }

        if (false !== strpos($system, '[[RECO]]')) {
            return $this->fakeRecommendations($last);
        }

        return "[Demo mode – the real AI is not connected]\n\nYou wrote: « ".mb_substr($last, 0, 200)." ».\n\n"
            .'To get real answers, set AI_PROVIDER=anthropic (online) or AI_PROVIDER=local (Ollama) in the .env.local file, then restart the server.';
    }

    private function fakePlan(string $payload): string
    {
        $in = json_decode($payload, true);
        $in = is_array($in) ? $in : [];
        $en = isset($in['language']) && 'English' === $in['language'];
        $country = (string) ($in['country'] ?? 'Italie');
        $days = max(1, min(21, (int) ($in['days'] ?? 3)));
        $budget = (float) ($in['budget'] ?? 1000);
        $perDay = round($budget * 0.85 / $days, 2);
        $interests = isset($in['interests']) && is_array($in['interests']) ? $in['interests'] : [];
        $focus = $interests ? implode(', ', $interests) : ($en ? 'discovery' : 'découverte');

        $plan = [];
        for ($i = 1; $i <= $days; ++$i) {
            $plan[] = [
                'dayNumber' => $i,
                'title' => $en ? sprintf('Day %d – Discovering %s', $i, $country) : sprintf('Jour %d – Découverte de %s', $i, $country),
                'location' => $country,
                'description' => $en
                    ? sprintf('A day built around "%s". Sample itinerary generated in demo mode.', $focus)
                    : sprintf('Journée orientée « %s ». Programme généré en mode démo.', $focus),
                'activities' => $en
                    ? ['Local breakfast', 'Visit a landmark', 'Traditional lunch', 'Evening walk']
                    : ['Petit-déjeuner local', 'Visite d\'un site emblématique', 'Déjeuner traditionnel', 'Promenade en fin de journée'],
                'estimatedCost' => $perDay,
            ];
        }

        return json_encode([
            'title' => $en ? sprintf('%d days in %s', $days, $country) : sprintf('%d jours en %s', $days, $country),
            'summary' => $en
                ? sprintf('Sample %d-day itinerary in %s for a budget of %s.', $days, $country, $budget)
                : sprintf('Itinéraire démo de %d jours en %s pour un budget de %s.', $days, $country, $budget),
            'estimatedTotal' => round($perDay * $days, 2),
            'tips' => $en
                ? ['Book transport in advance.', 'Keep a 10% margin for the unexpected.']
                : ['Réserve les transports à l\'avance.', 'Garde une marge de 10 % pour les imprévus.'],
            'days' => $plan,
        ], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    }

    private function fakeRecommendations(string $payload): string
    {
        $in = json_decode($payload, true);
        $in = is_array($in) ? $in : [];
        $wanted = array_map('mb_strtolower', isset($in['interests']) && is_array($in['interests']) ? $in['interests'] : []);
        $limit = max(1, min(8, (int) ($in['limit'] ?? 3)));

        $scored = [];
        foreach (self::CATALOG as $row) {
            list($name, $country, $desc, $season, $cost, $tags) = $row;
            $scored[] = [count(array_intersect($wanted, $tags)), [
                'name' => $name,
                'country' => $country,
                'description' => $desc,
                'bestSeason' => $season,
                'averageDailyCost' => $cost,
                'tags' => $tags,
            ]];
        }
        usort($scored, static function ($a, $b) {
            return $b[0] <=> $a[0];
        });

        $destinations = [];
        foreach (array_slice($scored, 0, $limit) as $s) {
            $destinations[] = $s[1];
        }

        return json_encode(['destinations' => $destinations], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    }
}
