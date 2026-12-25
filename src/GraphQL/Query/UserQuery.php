<?php

namespace App\GraphQL\Query;

use App\Entity\User;
use App\Service\CurrentUser;
use Overblog\GraphQLBundle\Definition\Resolver\AliasedInterface;
use Overblog\GraphQLBundle\Definition\Resolver\ResolverInterface;

final class UserQuery implements ResolverInterface, AliasedInterface
{
    private CurrentUser $currentUser;

    public function __construct(CurrentUser $currentUser)
    {
        $this->currentUser = $currentUser;
    }

    public static function getAliases(): array
    {
        return ['me' => 'me'];
    }

    public function me(): User
    {
        return $this->currentUser->require();
    }
}
