<?php

namespace App\GraphQL\Mutation;

use App\Entity\ChatConversation;
use App\Entity\ChatMessage;
use App\Service\Ai\AiTravelService;
use App\Service\CurrentUser;
use Doctrine\ORM\EntityManagerInterface;
use Overblog\GraphQLBundle\Definition\Argument;
use Overblog\GraphQLBundle\Definition\Resolver\AliasedInterface;
use Overblog\GraphQLBundle\Definition\Resolver\MutationInterface;
use Overblog\GraphQLBundle\Error\UserError;

final class ChatMutation implements MutationInterface, AliasedInterface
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
        return ['sendMessage' => 'send_message', 'deleteConversation' => 'delete_conversation'];
    }

    /** Retourne la réponse de l'assistant (qui référence sa conversation). */
    public function sendMessage(Argument $args): ChatMessage
    {
        $input = $args['input'];
        $conversationId = isset($input['conversationId']) ? (int) $input['conversationId'] : null;

        return $this->travel->chat($this->currentUser->require(), $conversationId, (string) $input['message']);
    }

    public function deleteConversation(Argument $args): bool
    {
        $conversation = $this->em->getRepository(ChatConversation::class)->find((int) $args['id']);
        if (!$conversation instanceof ChatConversation || $conversation->getUser() !== $this->currentUser->require()) {
            throw new UserError('Conversation introuvable.');
        }

        $this->em->remove($conversation);
        $this->em->flush();

        return true;
    }
}
