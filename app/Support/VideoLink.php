<?php

namespace App\Support;

/**
 * Reconnaît un lien YouTube, Vimeo ou Facebook et donne l'adresse du lecteur intégré.
 */
class VideoLink
{
    /**
     * @return array{source: string, embed: string, thumbnail: ?string}|null
     */
    public static function parse(?string $url): ?array
    {
        $url = trim((string) $url);

        if ($url === '' || ! preg_match('#^https?://#i', $url)) {
            return null;
        }

        $host = strtolower((string) parse_url($url, PHP_URL_HOST));
        $host = preg_replace('/^(www|m|mobile)\./', '', $host);

        if (in_array($host, ['youtube.com', 'youtu.be', 'youtube-nocookie.com'], true)) {
            $id = self::youtubeId($url, $host);

            return $id ? [
                'source' => 'youtube',
                'embed' => "https://www.youtube-nocookie.com/embed/{$id}?rel=0",
                'thumbnail' => "https://i.ytimg.com/vi/{$id}/hqdefault.jpg",
            ] : null;
        }

        if (in_array($host, ['vimeo.com', 'player.vimeo.com'], true)
            && preg_match('#/(?:video/)?(\d{6,12})(?:[/?\#]|$)#', (string) parse_url($url, PHP_URL_PATH).'/', $m)) {
            return ['source' => 'vimeo', 'embed' => "https://player.vimeo.com/video/{$m[1]}", 'thumbnail' => null];
        }

        if (in_array($host, ['facebook.com', 'fb.watch', 'web.facebook.com'], true)
            && preg_match('#/(videos|watch|reel|share/v|share/r)\b|^fb\.watch$#', ($host === 'fb.watch' ? 'fb.watch' : (string) parse_url($url, PHP_URL_PATH)))) {
            return [
                'source' => 'facebook',
                'embed' => 'https://www.facebook.com/plugins/video.php?show_text=false&href='.rawurlencode($url),
                'thumbnail' => null,
            ];
        }

        return null;
    }

    private static function youtubeId(string $url, string $host): ?string
    {
        $path = (string) parse_url($url, PHP_URL_PATH);
        parse_str((string) parse_url($url, PHP_URL_QUERY), $query);

        $id = match (true) {
            $host === 'youtu.be' => ltrim($path, '/'),
            isset($query['v']) => $query['v'],
            (bool) preg_match('#^/(embed|shorts|live|v)/([^/?]+)#', $path, $m) => $m[2],
            default => null,
        };

        return is_string($id) && preg_match('/^[A-Za-z0-9_-]{11}$/', $id) ? $id : null;
    }
}
