<?php

namespace App\GraphQL\Mutation;

use App\Entity\Trip;
use App\Service\Ai\AiTravelService;
use App\Service\CurrentUser;
use Doctrine\ORM\EntityManagerInterface;
use Overblog\GraphQLBundle\Definition\Argument;
use Overblog\GraphQLBundle\Definition\Resolver\AliasedInterface;
use Overblog\GraphQLBundle\Definition\Resolver\MutationInterface;
use Overblog\GraphQLBundle\Error\UserError;

final class TripMutation implements MutationInterface, AliasedInterface
{
    private EntityManagerInterface $em;
    private CurrentUser $currentUser;
    private AiTravelService $travel;

    public function __construct(EntityManagerInterface $em, CurrentUser $currentUser, AiTravelService $travel)
    {
        $this->em = $em;
        $this->currentUser = $currentUser;
        $this->travel = $travel;
    }

    public static function getAliases(): array
    {
        return [
            'createTripPlan' => 'create_trip_plan',
            'updateTrip' => 'update_trip',
            'deleteTrip' => 'delete_trip',
        ];
    }

    public function createTripPlan(Argument $args): Trip
    {
        return $this->travel->planTrip($this->currentUser->require(), $args['input']);
    }

    public function updateTrip(Argument $args): Trip
    {
        $trip = $this->findOwned((int) $args['id']);
        $input = $args['input'];

        if (isset($input['title'])) {
            $title = trim((string) $input['title']);
            if ('' === $title || mb_strlen($title) > 200) {
                throw new UserError('Titre invalide.');
            }
            $trip->setTitle($title);
        }
        if (isset($input['status'])) {
            if (!in_array($input['status'], Trip::STATUSES, true)) {
                throw new UserError('Statut invalide. Valeurs : '.implode(', ', Trip::STATUSES));
            }
            $trip->setStatus($input['status']);
        }

        $this->em->flush();

        return $trip;
    }

    public function deleteTrip(Argument $args): bool
    {
        $this->em->remove($this->findOwned((int) $args['id']));
        $this->em->flush();

        return true;
    }

    private function findOwned(int $id): Trip
    {
        $trip = $this->em->getRepository(Trip::class)->find($id);
        if (!$trip instanceof Trip || $trip->getUser() !== $this->currentUser->require()) {
            throw new UserError('Voyage introuvable.');
        }

        return $trip;
    }
}
