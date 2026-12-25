<?php

namespace App\Service;

use App\Entity\User;
use Overblog\GraphQLBundle\Error\UserError;
use Symfony\Component\Security\Core\Security;

final class CurrentUser
{
    private Security $security;

    public function __construct(Security $security)
    {
        $this->security = $security;
    }

    public function require(): User
    {
        $user = $this->security->getUser();
        if (!$user instanceof User) {
            throw new UserError('Authentification requise : envoie le header "Authorization: Bearer <token>".');
        }

        return $user;
    }
}
