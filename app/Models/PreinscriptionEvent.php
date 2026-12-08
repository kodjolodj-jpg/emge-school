<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Ligne d'historique d'un dossier : création, changement de statut,
 * pièces ajoutées par la famille.
 */
class PreinscriptionEvent extends Model
{
    protected $fillable = [
        'user_id',
        'type',
        'from_status',
        'to_status',
        'message',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
