<?php

namespace App\Service\Ai;

use Symfony\Contracts\HttpClient\Exception\ExceptionInterface;
use Symfony\Contracts\HttpClient\HttpClientInterface;

final class AnthropicAiClient implements AiClientInterface
{
    private const ENDPOINT = 'https://api.anthropic.com/v1/messages';

    private HttpClientInterface $http;
    private string $aiApiKey;
    private string $aiModel;

    public function __construct(HttpClientInterface $http, string $aiApiKey, string $aiModel)
    {
        $this->http = $http;
        $this->aiApiKey = $aiApiKey;
        $this->aiModel = $aiModel;
    }

    public function complete(string $system, array $messages, int $maxTokens = 1024): string
    {
        // Sous Windows, PHP coupe à 30 s même quand il attend l'API : on relève la limite.
        @set_time_limit(300);

        if ('' === $this->aiApiKey) {
            throw new AiException('AI_API_KEY est vide dans le fichier .env.');
        }

        try {
            $response = $this->http->request('POST', self::ENDPOINT, [
                'headers' => [
                    'x-api-key' => $this->aiApiKey,
                    'anthropic-version' => '2023-06-01',
                    'content-type' => 'application/json',
                ],
                'json' => [
                    'model' => $this->aiModel,
                    'max_tokens' => $maxTokens,
                    'system' => $system,
                    'messages' => $messages,
                ],
                'timeout' => 90,
            ]);

            if (200 !== $response->getStatusCode()) {
                throw new AiException(sprintf('Erreur API IA (HTTP %d).', $response->getStatusCode()));
            }

            $data = $response->toArray();
        } catch (ExceptionInterface $e) {
            throw new AiException('Impossible de contacter le service IA.', 0, $e);
        }

        $text = '';
        foreach (isset($data['content']) && is_array($data['content']) ? $data['content'] : [] as $block) {
            if (isset($block['type'], $block['text']) && 'text' === $block['type']) {
                $text .= $block['text'];
            }
        }

        if ('' === trim($text)) {
            throw new AiException('Réponse IA vide.');
        }

        return $text;
    }
}
