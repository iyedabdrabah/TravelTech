<?php

namespace App\Service\Ai;

final class AiClientFactory
{
    private AnthropicAiClient $anthropic;
    private OpenAiCompatibleAiClient $local;
    private MockAiClient $mock;
    private string $aiProvider;

    public function __construct(AnthropicAiClient $anthropic, OpenAiCompatibleAiClient $local, MockAiClient $mock, string $aiProvider)
    {
        $this->anthropic = $anthropic;
        $this->local = $local;
        $this->mock = $mock;
        $this->aiProvider = $aiProvider;
    }

    public function create(): AiClientInterface
    {
        switch (strtolower(trim($this->aiProvider))) {
            case 'anthropic':
                return $this->anthropic;
            case 'local':
            case 'ollama':
            case 'openai':
                return $this->local;
            default:
                return $this->mock;
        }
    }
}
