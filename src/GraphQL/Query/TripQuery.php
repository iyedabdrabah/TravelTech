<?php

namespace App\GraphQL\Query;

use App\Entity\Trip;
use App\Service\CurrentUser;
use Doctrine\ORM\EntityManagerInterface;
use Overblog\GraphQLBundle\Definition\Argument;
use Overblog\GraphQLBundle\Definition\Resolver\AliasedInterface;
use Overblog\GraphQLBundle\Definition\Resolver\ResolverInterface;
use Overblog\GraphQLBundle\Error\UserError;

final class TripQuery implements ResolverInterface, AliasedInterface
{
    private EntityManagerInterface $em;
    private CurrentUser $currentUser;

    public function __construct(EntityManagerInterface $em, CurrentUser $currentUser)
    {
        $this->em = $em;
        $this->currentUser = $currentUser;
    }

    public static function getAliases(): array
    {
        return ['trips' => 'trips', 'trip' => 'trip'];
    }

    /** @return Trip[] */
    public function trips(): array
    {
        return $this->em->getRepository(Trip::class)->findBy(
            ['user' => $this->currentUser->require()],
            ['createdAt' => 'DESC', 'id' => 'DESC']
        );
    }

    public function trip(Argument $args): Trip
    {
        $trip = $this->em->getRepository(Trip::class)->find((int) $args['id']);
        if (!$trip instanceof Trip || $trip->getUser() !== $this->currentUser->require()) {
            throw new UserError('Voyage introuvable.');
        }

        return $trip;
    }
}
