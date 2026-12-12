<?php

namespace App\Support;

use DOMDocument;
use DOMElement;
use DOMXPath;

/**
 * Nettoie un fichier SVG envoyé depuis l'administration.
 *
 * Un SVG est du code : il peut contenir des scripts qui s'exécuteraient
 * si quelqu'un ouvre le fichier directement. On ne garde que le dessin.
 */
class SvgSanitizer
{
    /** Éléments supprimés, avec leur contenu. */
    private const FORBIDDEN_ELEMENTS = [
        'script', 'foreignobject', 'iframe', 'object', 'embed', 'audio', 'video',
        'handler', 'listener', 'set', 'animate', 'animatemotion', 'animatetransform', 'animatecolor',
    ];

    private const MAX_BYTES = 2 * 1024 * 1024;

    /**
     * Renvoie le SVG nettoyé, ou null si le fichier n'est pas un SVG valide.
     */
    public static function clean(string $content): ?string
    {
        if ($content === '' || strlen($content) > self::MAX_BYTES) {
            return null;
        }

        // Les DOCTYPE et entités ouvrent la porte aux attaques XXE : refusés.
        if (stripos($content, '<!DOCTYPE') !== false || stripos($content, '<!ENTITY') !== false) {
            return null;
        }

        $previous = libxml_use_internal_errors(true);
        $dom = new DOMDocument;
        $loaded = $dom->loadXML($content, LIBXML_NONET | LIBXML_COMPACT);
        libxml_clear_errors();
        libxml_use_internal_errors($previous);

        $root = $dom->documentElement;

        if (! $loaded || ! $root || strtolower($root->localName) !== 'svg') {
            return null;
        }

        $xpath = new DOMXPath($dom);

        foreach (iterator_to_array($xpath->query('//*')) as $node) {
            if (! $node instanceof DOMElement || ! $node->parentNode) {
                continue;
            }

            if (in_array(strtolower($node->localName), self::FORBIDDEN_ELEMENTS, true)) {
                $node->parentNode->removeChild($node);

                continue;
            }

            if (strtolower($node->localName) === 'style' && self::isDangerousCss($node->textContent)) {
                $node->parentNode->removeChild($node);

                continue;
            }

            foreach (iterator_to_array($node->attributes) as $attribute) {
                $name = strtolower($attribute->localName);
                $value = trim($attribute->value);

                $remove = str_starts_with($name, 'on')
                    || ($name === 'href' && ! self::isSafeReference($value))
                    || ($name === 'style' && self::isDangerousCss($value));

                if ($remove) {
                    $node->removeAttributeNode($attribute);
                }
            }
        }

        // Pas de processing instructions (xml-stylesheet...) en dehors de l'en-tête.
        foreach (iterator_to_array($xpath->query('//processing-instruction()')) as $pi) {
            $pi->parentNode?->removeChild($pi);
        }

        self::normalizeSize($root);

        return $dom->saveXML($root);
    }

    /**
     * Donne au logo une taille et un cadrage lisibles partout (barre de navigation,
     * pied de page, admin) : un SVG sans viewBox ou sans largeur/hauteur s'affiche
     * sinon trop petit, déformé ou rogné.
     */
    private static function normalizeSize(DOMElement $root): void
    {
        $number = fn (string $value): ?float => preg_match('/^\s*([\d.]+)\s*(px)?\s*$/i', $value, $m) && (float) $m[1] > 0
            ? (float) $m[1]
            : null;

        $width = $number($root->getAttribute('width'));
        $height = $number($root->getAttribute('height'));
        $viewBox = preg_split('/[\s,]+/', trim($root->getAttribute('viewBox')));

        if (count($viewBox) !== 4 || (float) $viewBox[2] <= 0 || (float) $viewBox[3] <= 0) {
            if ($width === null || $height === null) {
                return;
            }

            $root->setAttribute('viewBox', "0 0 {$width} {$height}");
            $viewBox = [0, 0, $width, $height];
        }

        // Largeur et hauteur en pixels, d'après le viewBox, à la place des pourcentages ou valeurs absentes.
        if ($width === null || $height === null) {
            $root->setAttribute('width', (string) (float) $viewBox[2]);
            $root->setAttribute('height', (string) (float) $viewBox[3]);
        }

        if (! $root->hasAttribute('preserveAspectRatio')) {
            $root->setAttribute('preserveAspectRatio', 'xMidYMid meet');
        }
    }

    /** Seules les références internes (#id) et les images intégrées sont permises. */
    private static function isSafeReference(string $value): bool
    {
        return str_starts_with($value, '#')
            || (bool) preg_match('#^data:image/(png|jpe?g|gif|webp);base64,#i', $value);
    }

    private static function isDangerousCss(string $css): bool
    {
        return (bool) preg_match('/javascript:|expression\s*\(|@import|url\s*\(\s*[\'"]?\s*(?!#|data:image\/)/i', $css);
    }
}
