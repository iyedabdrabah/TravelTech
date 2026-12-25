<?php

namespace App\GraphQL\Mutation;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;
use Overblog\GraphQLBundle\Definition\Argument;
use Overblog\GraphQLBundle\Definition\Resolver\AliasedInterface;
use Overblog\GraphQLBundle\Definition\Resolver\MutationInterface;
use Overblog\GraphQLBundle\Error\UserError;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

final class AuthMutation implements MutationInterface, AliasedInterface
{
    private EntityManagerInterface $em;
    private UserPasswordHasherInterface $hasher;
    private JWTTokenManagerInterface $jwt;

    public function __construct(EntityManagerInterface $em, UserPasswordHasherInterface $hasher, JWTTokenManagerInterface $jwt)
    {
        $this->em = $em;
        $this->hasher = $hasher;
        $this->jwt = $jwt;
    }

    public static function getAliases(): array
    {
        return ['register' => 'register', 'login' => 'login'];
    }

    /** @return array{token: string, user: User} */
    public function register(Argument $args): array
    {
        $input = $args['input'];
        $email = mb_strtolower(trim((string) $input['email']));
        $password = (string) $input['password'];
        $fullName = trim((string) $input['fullName']);

        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 180) {
            throw new UserError('Adresse email invalide.');
        }
        if (mb_strlen($password) < 8) {
            throw new UserError('Le mot de passe doit contenir au moins 8 caractères.');
        }
        if ('' === $fullName || mb_strlen($fullName) > 120) {
            throw new UserError('Nom invalide.');
        }
        if (null !== $this->em->getRepository(User::class)->findOneBy(['email' => $email])) {
            throw new UserError('Un compte existe déjà avec cet email.');
        }

        $user = (new User())->setEmail($email)->setFullName($fullName);
        $user->setPassword($this->hasher->hashPassword($user, $password));
        $this->em->persist($user);
        $this->em->flush();

        return ['token' => $this->jwt->create($user), 'user' => $user];
    }

    /** @return array{token: string, user: User} */
    public function login(Argument $args): array
    {
        $email = mb_strtolower(trim((string) $args['email']));
        $user = $this->em->getRepository(User::class)->findOneBy(['email' => $email]);

        if (!$user instanceof User || !$this->hasher->isPasswordValid($user, (string) $args['password'])) {
            throw new UserError('Email ou mot de passe incorrect.');
        }

        return ['token' => $this->jwt->create($user), 'user' => $user];
    }
}
