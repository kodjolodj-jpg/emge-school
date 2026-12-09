<?php

namespace App\Models\Concerns;

/**
 * Version anglaise facultative de certains champs (titre, résumé...).
 *
 * Les traductions sont rangées dans la colonne JSON « translations » :
 * {"en": {"title": "...", "excerpt": "..."}}. Sur le site anglais, les
 * champs listés dans $translatable renvoient leur version anglaise quand
 * elle existe, sinon le texte français. L'administration voit toujours
 * le texte d'origine.
 */
trait HasTranslations
{
    public function initializeHasTranslations(): void
    {
        $this->mergeCasts(['translations' => 'array']);
        $this->mergeFillable(['translations']);
    }

    public function getAttributeValue($key)
    {
        $value = parent::getAttributeValue($key);

        if ($this->translates($key)) {
            $translation = $this->translationFor($key);

            if (filled($translation)) {
                return $translation;
            }
        }

        return $value;
    }

    public function attributesToArray()
    {
        $attributes = parent::attributesToArray();

        // Les versions anglaises ne servent qu'aux formulaires de l'admin.
        if (! request()->is('admin', 'admin/*')) {
            unset($attributes['translations']);
        }

        if ($this->shouldTranslate()) {
            foreach ($this->translatable as $key) {
                if (array_key_exists($key, $attributes) && filled($translation = $this->translationFor($key))) {
                    $attributes[$key] = $translation;
                }
            }
        }

        return $attributes;
    }

    /** Le contenu principal (le titre) existe-t-il dans la langue du site ? */
    public function isTranslated(): bool
    {
        return ! $this->shouldTranslate() || filled($this->translationFor($this->translatable[0]));
    }

    protected function translates(string $key): bool
    {
        return in_array($key, $this->translatable, true) && $this->shouldTranslate();
    }

    protected function shouldTranslate(): bool
    {
        return app()->getLocale() !== 'fr' && ! request()->is('admin', 'admin/*');
    }

    protected function translationFor(string $key): ?string
    {
        $translations = parent::getAttributeValue('translations') ?? [];

        return $translations[app()->getLocale()][$key] ?? null;
    }
}
