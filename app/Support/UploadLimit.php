<?php

namespace App\Support;

/**
 * Taille maximale d'envoi réellement permise par PHP (upload_max_filesize et post_max_size).
 */
class UploadLimit
{
    public static function bytes(int $cap): int
    {
        $limits = array_filter([
            self::toBytes((string) ini_get('upload_max_filesize')),
            self::toBytes((string) ini_get('post_max_size')),
            $cap,
        ], fn ($value) => $value > 0);

        return (int) min($limits);
    }

    public static function megabytes(int $cap): int
    {
        return (int) floor(self::bytes($cap) / 1048576);
    }

    private static function toBytes(string $value): int
    {
        $value = trim($value);

        if ($value === '' || $value === '-1' || $value === '0') {
            return 0;
        }

        $number = (float) $value;

        return (int) match (strtolower(substr($value, -1))) {
            'g' => $number * 1073741824,
            'm' => $number * 1048576,
            'k' => $number * 1024,
            default => $number,
        };
    }
}
