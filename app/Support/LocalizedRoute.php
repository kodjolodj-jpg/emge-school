<?php

namespace App\Support;

/**
 * Adresses des pages publiques dans la langue de la requête en cours.
 */
class LocalizedRoute
{
    public static function name(string $name): string
    {
        return app()->getLocale() === 'en' ? "en.{$name}" : $name;
    }

    public static function to(string $name, array $parameters = []): string
    {
        return route(self::name($name), $parameters);
    }

    /** Adresse d'une page publique pour une langue donnée (e-mails envoyés plus tard). */
    public static function url(string $path, ?string $locale = null): string
    {
        $locale ??= app()->getLocale();
        $path = '/'.ltrim($path, '/');

        return url($locale === 'en' ? rtrim('/en'.$path, '/') : $path);
    }
}
