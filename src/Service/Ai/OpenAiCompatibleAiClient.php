<?php

namespace App\Service\Ai;

use Symfony\Contracts\HttpClient\Exception\ExceptionInterface;
use Symfony\Contracts\HttpClient\HttpClientInterface;

/**
 * Client pour un serveur local compatible OpenAI : Ollama, LM Studio, llama.cpp, vLLM...
 * Ollama : AI_BASE_URL=http://localhost:11434/v1
 * LM Studio : AI_BASE_URL=http://localhost:1234/v1
 */
final class OpenAiCompatibleAiClient implements AiClientInterface
{
    private HttpClientInterface $http;
    private string $baseUrl;
    private string $apiKey;
    private string $model;

    public function __construct(HttpClientInterface $http, string $aiBaseUrl, string $aiApiKey, string $aiModel)
    {
        $this->http = $http;
        $this->baseUrl = rtrim(trim($aiBaseUrl), '/');
        $this->apiKey = $aiApiKey;
        $this->model = trim($aiModel);
    }

    public function complete(string $system, array $messages, int $maxTokens = 1024): string
    {
        // Un modèle local peut être lent : on évite la limite de 30 s de PHP sous Windows.
        @set_time_limit(600);

        if ('' === $this->model) {
            throw new AiException('AI_MODEL est vide : mets le nom exact de ton modèle (commande « ollama list »).');
        }

        $chat = array_merge([['role' => 'system', 'content' => $system]], $messages);
        $headers = ['Content-Type' => 'application/json'];
        if ('' !== trim($this->apiKey)) {
            $headers['Authorization'] = 'Bearer '.trim($this->apiKey);
        }

        try {
            $response = $this->http->request('POST', $this->baseUrl.'/chat/completions', [
                'headers' => $headers,
                'json' => [
                    'model' => $this->model,
                    'messages' => $chat,
                    'max_tokens' => $maxTokens,
                    'stream' => false,
                ],
                'timeout' => 600,
            ]);

            $status = $response->getStatusCode();
            if (200 !== $status) {
                throw new AiException(sprintf('Serveur IA local : erreur HTTP %d. Vérifie AI_BASE_URL et AI_MODEL (%s).', $status, $this->model));
            }

            $data = $response->toArray();
        } catch (ExceptionInterface $e) {
            throw new AiException(sprintf('Impossible de contacter le serveur IA local (%s). Est-il lancé ?', $this->baseUrl), 0, $e);
        }

        $text = '';
        if (isset($data['choices'][0]['message']['content']) && is_string($data['choices'][0]['message']['content'])) {
            $text = $data['choices'][0]['message']['content'];
        }

        // Les modèles « reasoning » (deepseek-r1, qwen3...) ajoutent un bloc <think>...</think>.
        $text = trim((string) preg_replace('#<think>.*?</think>#s', '', $text));

        if ('' === $text) {
            throw new AiException('Réponse vide du modèle local.');
        }

        return $text;
    }
}
