<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Pièce jointe d'un dossier de préinscription.
 * Le fichier est stocké sur le disque privé "local" : il n'est jamais
 * accessible par une adresse publique, seulement depuis l'administration.
 */
class PreinscriptionDocument extends Model
{
    protected $fillable = [
        'type',
        'original_name',
        'path',
        'mime_type',
        'size',
    ];

    public function preinscription(): BelongsTo
    {
        return $this->belongsTo(Preinscription::class);
    }

    public function typeLabel(): string
    {
        return __(Preinscription::DOCUMENT_TYPES[$this->type] ?? $this->type);
    }
}
