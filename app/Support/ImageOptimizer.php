<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Throwable;

/**
 * Enregistre une photo envoyée depuis l'admin en la rendant plus légère :
 * redressée selon l'orientation du téléphone, ramenée à 1920 px de large au plus
 * et réencodée (WebP, sinon JPEG). Une photo de téléphone de 5 Mo passe
 * généralement sous les 400 Ko, ce qui accélère toutes les pages.
 *
 * Sans l'extension GD, ou en cas de souci, le fichier d'origine est conservé tel quel.
 */
class ImageOptimizer
{
    public const MAX_SIZE = 1920;

    private const QUALITY = 82;

    private const TYPES = ['image/jpeg', 'image/png', 'image/webp'];

    public static function store(UploadedFile $file, string $directory, string $disk = 'public'): string
    {
        $optimized = self::optimize($file);

        if ($optimized === null) {
            return $file->store($directory, $disk);
        }

        [$binary, $extension] = $optimized;
        $path = trim($directory, '/').'/'.Str::random(40).'.'.$extension;
        Storage::disk($disk)->put($path, $binary);

        return $path;
    }

    /** @return array{0: string, 1: string}|null contenu réencodé et extension, ou null pour garder l'original */
    public static function optimize(UploadedFile $file): ?array
    {
        if (! extension_loaded('gd') || ! in_array($file->getMimeType(), self::TYPES, true)) {
            return null;
        }

        try {
            $image = @imagecreatefromstring((string) file_get_contents($file->getRealPath()));

            if ($image === false) {
                return null;
            }

            $image = self::orient($image, $file);
            $image = self::shrink($image);
            $binary = self::encode($image, $file->getMimeType() === 'image/png' && self::hasTransparency($image));
            imagedestroy($image);

            // Inutile de garder une version plus lourde que l'original.
            if ($binary === null || strlen($binary[0]) >= $file->getSize()) {
                return null;
            }

            return $binary;
        } catch (Throwable $e) {
            report($e);

            return null;
        }
    }

    /** Applique la rotation indiquée par l'appareil photo (EXIF). */
    private static function orient(\GdImage $image, UploadedFile $file): \GdImage
    {
        if ($file->getMimeType() !== 'image/jpeg' || ! function_exists('exif_read_data')) {
            return $image;
        }

        $orientation = (int) (@exif_read_data($file->getRealPath())['Orientation'] ?? 1);
        $angle = [3 => 180, 6 => -90, 8 => 90][$orientation] ?? 0;

        if ($angle === 0) {
            return $image;
        }

        $rotated = imagerotate($image, $angle, 0);

        if ($rotated === false) {
            return $image;
        }

        imagedestroy($image);

        return $rotated;
    }

    private static function shrink(\GdImage $image): \GdImage
    {
        $width = imagesx($image);
        $height = imagesy($image);
        $ratio = self::MAX_SIZE / max($width, $height);

        if ($ratio >= 1) {
            return $image;
        }

        $resized = imagescale($image, (int) round($width * $ratio), (int) round($height * $ratio), IMG_BICUBIC);

        if ($resized === false) {
            return $image;
        }

        imagedestroy($image);

        return $resized;
    }

    private static function hasTransparency(\GdImage $image): bool
    {
        if (! imageistruecolor($image)) {
            return imagecolortransparent($image) >= 0;
        }

        $width = imagesx($image);
        $height = imagesy($image);
        $step = max(1, (int) (min($width, $height) / 40));

        for ($x = 0; $x < $width; $x += $step) {
            for ($y = 0; $y < $height; $y += $step) {
                if ((imagecolorat($image, $x, $y) >> 24) & 0x7F) {
                    return true;
                }
            }
        }

        return false;
    }

    /** @return array{0: string, 1: string}|null */
    private static function encode(\GdImage $image, bool $transparent): ?array
    {
        ob_start();

        if (function_exists('imagewebp')) {
            imagealphablending($image, false);
            imagesavealpha($image, true);
            $ok = imagewebp($image, null, self::QUALITY);
            $extension = 'webp';
        } elseif ($transparent) {
            imagesavealpha($image, true);
            $ok = imagepng($image, null, 6);
            $extension = 'png';
        } else {
            imageinterlace($image, true);
            $ok = imagejpeg($image, null, self::QUALITY);
            $extension = 'jpg';
        }

        $binary = ob_get_clean();

        return $ok && $binary !== false && $binary !== '' ? [$binary, $extension] : null;
    }
}
