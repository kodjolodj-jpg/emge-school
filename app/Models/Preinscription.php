<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Preinscription extends Model
{
    use HasFactory;

    /**
     * Étapes d'un dossier, dans l'ordre du pipeline de l'administration.
     * Les libellés sont ceux affichés aux familles et dans l'admin.
     */
    public const STATUSES = [
        'pending' => 'Reçue',
        'contacted' => "En cours d'étude",
        'incomplete' => 'Pièces manquantes',
        'accepted' => 'Acceptée',
        'rejected' => 'Non retenue',
    ];

    /** Pièces que la famille peut joindre au dossier. */
    public const DOCUMENT_TYPES = [
        'birth_certificate' => 'Acte de naissance',
        'report_card' => 'Derniers bulletins',
        'photo' => "Photo d'identité",
        'other' => 'Autre document',
    ];

    /** Règle de validation commune à tous les envois de pièces. */
    public const DOCUMENT_RULE = 'file|mimes:pdf,jpg,jpeg,png,webp|max:5120';

    protected $fillable = [
        'locale',
        'reference',
        'student_first_name',
        'student_last_name',
        'birth_date',
        'cycle',
        'class_level',
        'parent_name',
        'email',
        'phone',
        'message',
        'status',
        'admin_note',
        'parent_message',
        'privacy_accepted_at',
    ];

    protected $casts = [
        'birth_date' => 'date',
        'privacy_accepted_at' => 'datetime',
    ];

    public function documents(): HasMany
    {
        return $this->hasMany(PreinscriptionDocument::class);
    }

    public function events(): HasMany
    {
        return $this->hasMany(PreinscriptionEvent::class);
    }

    /** Numéro communiqué à la famille, par exemple EMGE-2026-00042. */
    public function assignReference(): void
    {
        $this->forceFill([
            'reference' => sprintf('EMGE-%s-%05d', ($this->created_at ?? now())->format('Y'), $this->id),
        ])->save();
    }

    public function statusLabel(): string
    {
        return __(self::STATUSES[$this->status] ?? $this->status);
    }

    public function studentName(): string
    {
        return trim($this->student_first_name.' '.$this->student_last_name);
    }

    /**
     * Retrouve un dossier à partir de son numéro et du téléphone du responsable.
     * Seuls les chiffres comptent, et les 8 derniers suffisent : la famille peut
     * saisir son numéro avec ou sans indicatif (+228) et avec des espaces.
     */
    public static function findForTracking(string $reference, string $phone): ?self
    {
        $digits = substr(preg_replace('/\D/', '', $phone), -8);

        if (strlen($digits) < 8) {
            return null;
        }

        $dossier = static::query()
            ->where('reference', strtoupper(trim($reference)))
            ->first();

        if (! $dossier) {
            return null;
        }

        $stored = substr(preg_replace('/\D/', '', (string) $dossier->phone), -8);

        return hash_equals($stored, $digits) ? $dossier : null;
    }

    /** Ajoute une ligne à l'historique du dossier. */
    public function log(string $type, array $attributes = []): PreinscriptionEvent
    {
        return $this->events()->create(['type' => $type, ...$attributes]);
    }
}
