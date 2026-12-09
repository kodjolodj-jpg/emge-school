<?php

namespace App\Support;

/**
 * Validation et nettoyage des versions anglaises saisies dans l'admin.
 */
class Translations
{
    public const LOCALES = ['en'];

    /**
     * Règles pour translations.en.* : $fields = ['title' => 255, 'content' => 20000].
     */
    public static function rules(array $fields): array
    {
        $rules = ['translations' => ['nullable', 'array']];

        foreach (self::LOCALES as $locale) {
            foreach ($fields as $field => $max) {
                $rules["translations.{$locale}.{$field}"] = ['nullable', 'string', "max:{$max}"];
            }
        }

        return $rules;
    }

    /** Ne garde que les champs remplis ; null s'il n'y a aucune traduction. */
    public static function clean(?array $translations, array $fields): ?array
    {
        $clean = [];

        foreach (self::LOCALES as $locale) {
            foreach (array_keys($fields) as $field) {
                $value = trim((string) ($translations[$locale][$field] ?? ''));

                if ($value !== '') {
                    $clean[$locale][$field] = $value;
                }
            }
        }

        return $clean ?: null;
    }
}
