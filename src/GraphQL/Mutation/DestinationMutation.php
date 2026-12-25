<?php

namespace App\GraphQL\Mutation;

use App\Entity\Destination;
use App\Entity\SavedDestination;
use App\Service\CurrentUser;
use Doctrine\ORM\EntityManagerInterface;
use Overblog\GraphQLBundle\Definition\Argument;
use Overblog\GraphQLBundle\Definition\Resolver\AliasedInterface;
use Overblog\GraphQLBundle\Definition\Resolver\MutationInterface;
use Overblog\GraphQLBundle\Error\UserError;

final class DestinationMutation implements MutationInterface, AliasedInterface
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
        return [
            'saveDestination' => 'save_destination',
            'removeSavedDestination' => 'remove_saved_destination',
        ];
    }

    public function saveDestination(Argument $args): SavedDestination
    {
        $user = $this->currentUser->require();
        $destination = $this->em->getRepository(Destination::class)->find((int) $args['destinationId']);
        if (!$destination instanceof Destination) {
            throw new UserError('Destination introuvable.');
        }

        $existing = $this->em->getRepository(SavedDestination::class)->findOneBy(['user' => $user, 'destination' => $destination]);
        if ($existing instanceof SavedDestination) {
            return $existing;
        }

        $saved = new SavedDestination($user, $destination);
        $this->em->persist($saved);
        $this->em->flush();

        return $saved;
    }

    public function removeSavedDestination(Argument $args): bool
    {
        $user = $this->currentUser->require();
        $saved = $this->em->getRepository(SavedDestination::class)->findOneBy([
            'user' => $user,
            'destination' => (int) $args['destinationId'],
        ]);
        if (!$saved instanceof SavedDestination) {
            return false;
        }

        $this->em->remove($saved);
        $this->em->flush();

        return true;
    }
}
