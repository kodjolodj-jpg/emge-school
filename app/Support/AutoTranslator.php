<?php

namespace App\Support;

use Illuminate\Support\Facades\Http;
use RuntimeException;
use Throwable;

/**
 * Traduction automatique français vers anglais avec DeepL.
 * Clé dans .env : DEEPL_API_KEY (les clés gratuites finissent par « :fx »).
 */
class AutoTranslator
{
    public static function available(): bool
    {
        return filled(config('services.deepl.key'));
    }

    /**
     * @param  array<string, string>  $texts  ['title' => '...', 'content' => '...']
     * @return array<string, string>
     */
    public static function toEnglish(array $texts): array
    {
        $texts = array_filter($texts, fn ($text) => filled($text));

        if (! $texts) {
            return [];
        }

        if (! self::available()) {
            throw new RuntimeException('La traduction automatique n\'est pas configurée.');
        }

        $key = config('services.deepl.key');
        $endpoint = str_ends_with($key, ':fx')
            ? 'https://api-free.deepl.com/v2/translate'
            : 'https://api.deepl.com/v2/translate';

        try {
            $response = Http::timeout(20)
                ->withHeaders(['Authorization' => 'DeepL-Auth-Key '.$key])
                ->asJson()
                ->post($endpoint, [
                    'text' => array_values($texts),
                    'source_lang' => 'FR',
                    'target_lang' => 'EN-GB',
                    'preserve_formatting' => true,
                ]);
        } catch (Throwable $e) {
            throw new RuntimeException('Le service de traduction est injoignable. Réessayez dans un instant.', 0, $e);
        }

        if ($response->status() === 456) {
            throw new RuntimeException('Le quota mensuel de traduction DeepL est atteint.');
        }

        if ($response->failed()) {
            throw new RuntimeException('La traduction a échoué (code '.$response->status().'). Vérifiez la clé DEEPL_API_KEY.');
        }

        $translated = collect($response->json('translations', []))->pluck('text')->all();

        return array_combine(array_keys($texts), array_pad($translated, count($texts), ''));
    }
}
