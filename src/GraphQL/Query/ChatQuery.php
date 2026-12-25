<?php

namespace App\GraphQL\Query;

use App\Entity\ChatConversation;
use App\Service\CurrentUser;
use Doctrine\ORM\EntityManagerInterface;
use Overblog\GraphQLBundle\Definition\Argument;
use Overblog\GraphQLBundle\Definition\Resolver\AliasedInterface;
use Overblog\GraphQLBundle\Definition\Resolver\ResolverInterface;
use Overblog\GraphQLBundle\Error\UserError;

final class ChatQuery implements ResolverInterface, AliasedInterface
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
        return ['conversations' => 'conversations', 'conversation' => 'conversation'];
    }

    /** @return ChatConversation[] */
    public function conversations(): array
    {
        return $this->em->getRepository(ChatConversation::class)->findBy(
            ['user' => $this->currentUser->require()],
            ['id' => 'DESC']
        );
    }

    public function conversation(Argument $args): ChatConversation
    {
        $conversation = $this->em->getRepository(ChatConversation::class)->find((int) $args['id']);
        if (!$conversation instanceof ChatConversation || $conversation->getUser() !== $this->currentUser->require()) {
            throw new UserError('Conversation introuvable.');
        }

        return $conversation;
    }
}
