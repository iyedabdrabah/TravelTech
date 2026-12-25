<?php

namespace App\Service\Ai;

interface AiClientInterface
{
    /**
     * @param array<int, array{role: string, content: string}> $messages
     *
     * @throws AiException
     */
    public function complete(string $system, array $messages, int $maxTokens = 1024): string;
}
