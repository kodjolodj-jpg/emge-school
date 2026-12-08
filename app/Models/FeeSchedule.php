<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

/**
 * Tarifs et informations pratiques d'une année scolaire.
 */
class FeeSchedule extends Model
{
    public const CYCLES = ['maternelle', 'primaire', 'college'];

    public const UNITS = ['', 'jour', 'mois', 'trimestre', 'an'];

    private const CACHE_KEY = 'tarifs.publies';

    protected $fillable = [
        'school_year',
        'data',
        'is_published',
        'published_at',
        'updated_by',
    ];

    protected $casts = [
        'data' => 'array',
        'is_published' => 'boolean',
        'published_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        // Toute modification vide le cache : le site affiche aussitôt les nouveaux montants.
        static::saved(fn () => Cache::forget(self::CACHE_KEY));
        static::deleted(fn () => Cache::forget(self::CACHE_KEY));
    }

    /**
     * Données affichées sur le site public : l'année publiée, sinon les
     * valeurs par défaut de config/tarifs.php.
     */
    public static function publicData(): array
    {
        $defaults = fn () => [
            'school_year' => config('tarifs.school_year'),
            'cycles' => self::normalize(config('tarifs'))['cycles'],
        ];

        try {
            return Cache::rememberForever(self::CACHE_KEY, function () use ($defaults) {
                $published = static::query()->where('is_published', true)->first();

                if (! $published) {
                    return $defaults();
                }

                return [
                    'school_year' => $published->school_year,
                    'cycles' => self::normalize($published->data)['cycles'],
                ];
            });
        } catch (QueryException) {
            // Table absente (migration pas encore lancée) : le site reste en ligne.
            return $defaults();
        }
    }

    /**
     * Crée l'année par défaut (publiée) la première fois que l'on ouvre le module.
     */
    public static function ensureDefault(): void
    {
        if (static::query()->exists()) {
            return;
        }

        static::create([
            'school_year' => config('tarifs.school_year'),
            'data' => self::normalize(config('tarifs')),
            'is_published' => true,
            'published_at' => now(),
        ]);
    }

    /**
     * Publie cette année et retire la publication des autres.
     */
    public function publish(): void
    {
        DB::transaction(function () {
            static::query()->whereKeyNot($this->getKey())->update(['is_published' => false]);

            $this->forceFill([
                'is_published' => true,
                'published_at' => now(),
            ])->save();
        });
    }

    /**
     * Garde uniquement la structure attendue, dans l'ordre des cycles,
     * avec des montants entiers. Protège le site d'une donnée incomplète.
     */
    public static function normalize(?array $data): array
    {
        $defaults = config('tarifs.cycles');
        $cycles = [];

        foreach (self::CYCLES as $key) {
            $cycle = $data['cycles'][$key] ?? $defaults[$key];

            $cycles[$key] = [
                'label' => (string) ($cycle['label'] ?? $defaults[$key]['label']),

                'fees' => array_values(array_map(fn ($fee) => [
                    'key' => (string) ($fee['key'] ?? ''),
                    'title' => (string) ($fee['title'] ?? ''),
                    'amount' => (int) ($fee['amount'] ?? 0),
                    'unit' => in_array($fee['unit'] ?? '', self::UNITS, true) ? ($fee['unit'] ?? '') : '',
                    'description' => (string) ($fee['description'] ?? ''),
                ], $cycle['fees'] ?? [])),

                'installments' => array_values(array_map(fn ($row) => [
                    'label' => (string) ($row['label'] ?? ''),
                    'due' => (string) ($row['due'] ?? ''),
                    'amount' => (int) ($row['amount'] ?? 0),
                ], $cycle['installments'] ?? [])),

                'schedule' => array_values(array_filter(
                    array_map(fn ($line) => trim((string) $line), $cycle['schedule'] ?? []),
                    fn ($line) => $line !== ''
                )),
            ];
        }

        return ['cycles' => $cycles];
    }
}
