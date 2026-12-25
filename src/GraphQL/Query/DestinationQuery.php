<?php

namespace App\GraphQL\Query;

use App\Entity\Destination;
use App\Entity\SavedDestination;
use App\Service\Ai\AiTravelService;
use App\Service\CurrentUser;
use Doctrine\ORM\EntityManagerInterface;
use Overblog\GraphQLBundle\Definition\Argument;
use Overblog\GraphQLBundle\Definition\Resolver\AliasedInterface;
use Overblog\GraphQLBundle\Definition\Resolver\ResolverInterface;

final class DestinationQuery implements ResolverInterface, AliasedInterface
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
            'destinations' => 'destinations',
            'recommendDestinations' => 'recommendDestinations',
            'savedDestinations' => 'savedDestinations',
        ];
    }

    /** @return Destination[] */
    public function destinations(Argument $args): array
    {
        $this->currentUser->require();

        $qb = $this->em->getRepository(Destination::class)->createQueryBuilder('d')
            ->orderBy('d.name', 'ASC')
            ->setMaxResults(50);

        $search = isset($args['search']) ? trim((string) $args['search']) : '';
        if ('' !== $search) {
            $qb->andWhere('d.name LIKE :s OR d.country LIKE :s')
                ->setParameter('s', '%'.addcslashes($search, '%_\\').'%');
        }

        return $qb->getQuery()->getResult();
    }

    /** @return Destination[] */
    public function recommendDestinations(Argument $args): array
    {
        $this->currentUser->require();

        return $this->travel->recommendDestinations($args['input']);
    }

    /** @return SavedDestination[] */
    public function savedDestinations(): array
    {
        return $this->em->getRepository(SavedDestination::class)->findBy(
            ['user' => $this->currentUser->require()],
            ['id' => 'DESC']
        );
    }
}
