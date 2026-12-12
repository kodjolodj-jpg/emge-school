<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;

class TourStop extends Model
{
    use HasTranslations;

    /** Champs qui peuvent avoir une version anglaise (le premier sert de repère). */
    protected array $translatable = ['title', 'summary', 'description'];

    public const CYCLES = [
        'maternelle' => 'Maternelle',
        'primaire' => 'Primaire',
        'college' => 'Collège',
    ];

    protected $fillable = ['title', 'summary', 'description', 'cycle', 'panorama', 'position', 'is_published'];

    protected $casts = [
        'position' => 'integer',
        'is_published' => 'boolean',
    ];

    public function photos(): HasMany
    {
        return $this->hasMany(TourStopPhoto::class)->orderBy('position')->orderBy('id');
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('position')->orderBy('id');
    }

    public static function nextPosition(): int
    {
        return (int) static::max('position') + 1;
    }

    public function panoramaUrl(): ?string
    {
        return $this->panorama ? Storage::disk('public')->url($this->panorama) : null;
    }

    /** Supprime les fichiers de l'étape avant la ligne en base. */
    public function deleteWithFiles(): void
    {
        $paths = $this->photos()->pluck('path')->push($this->panorama)->filter()->all();
        Storage::disk('public')->delete($paths);
        $this->delete();
    }
}
