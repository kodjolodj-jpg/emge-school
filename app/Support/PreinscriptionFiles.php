<?php

namespace App\Support;

use App\Models\Preinscription;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

/**
 * Pièces jointes des dossiers de préinscription.
 *
 * Les fichiers sont envoyés sous la forme documents[birth_certificate],
 * documents[report_card], etc. et rangés sur le disque privé "local",
 * dans preinscriptions/{id}/.
 */
class PreinscriptionFiles
{
    public const DISK = 'local';

    /** Règles de validation : chaque type de pièce est facultatif. */
    public static function rules(): array
    {
        $rules = ['documents' => ['nullable', 'array']];

        foreach (array_keys(Preinscription::DOCUMENT_TYPES) as $type) {
            $rules["documents.{$type}"] = ['nullable', ...explode('|', Preinscription::DOCUMENT_RULE)];
        }

        return $rules;
    }

    public static function messages(): array
    {
        return [
            'documents.*.mimes' => __('Formats acceptés : PDF, JPG, PNG ou WEBP.'),
            'documents.*.max' => __('Chaque fichier doit faire 5 Mo au maximum.'),
            'documents.*.file' => __("Le fichier n'a pas pu être envoyé, merci de réessayer."),
        ];
    }

    /**
     * Enregistre les pièces envoyées et renvoie leurs libellés.
     * Une nouvelle pièce d'un type déjà présent remplace l'ancienne.
     */
    public static function store(Preinscription $preinscription, Request $request): array
    {
        $added = [];

        foreach (array_keys(Preinscription::DOCUMENT_TYPES) as $type) {
            $file = $request->file("documents.{$type}");

            if (! $file) {
                continue;
            }

            foreach ($preinscription->documents()->where('type', $type)->get() as $old) {
                Storage::disk(self::DISK)->delete($old->path);
                $old->delete();
            }

            $document = $preinscription->documents()->create([
                'type' => $type,
                'original_name' => mb_substr($file->getClientOriginalName(), 0, 200),
                'path' => $file->store("preinscriptions/{$preinscription->id}", self::DISK),
                'mime_type' => $file->getMimeType(),
                'size' => $file->getSize(),
            ]);

            $added[] = $document->typeLabel();
        }

        return $added;
    }

    public static function deleteAll(Preinscription $preinscription): void
    {
        Storage::disk(self::DISK)->deleteDirectory("preinscriptions/{$preinscription->id}");
    }
}
