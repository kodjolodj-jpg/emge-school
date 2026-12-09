<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

class VisitSlot extends Model
{
    /** Statuts de visite qui occupent une place. */
    public const ACTIVE_STATUSES = ['pending', 'confirmed'];

    protected $fillable = ['date', 'start_time', 'end_time', 'capacity', 'is_open'];

    protected $casts = [
        'date' => 'date',
        'capacity' => 'integer',
        'is_open' => 'boolean',
    ];

    public function visites(): HasMany
    {
        return $this->hasMany(Visite::class);
    }

    public function activeVisites(): HasMany
    {
        return $this->visites()->whereIn('status', self::ACTIVE_STATUSES);
    }

    /** Créneaux qui n'ont pas encore commencé. */
    public function scopeUpcoming(Builder $query): Builder
    {
        return $query
            ->where(fn ($q) => $q
                ->whereDate('date', '>', today())
                ->orWhere(fn ($q) => $q->whereDate('date', today())->whereTime('start_time', '>', now()->format('H:i:s'))))
            ->orderBy('date')
            ->orderBy('start_time');
    }

    public function startsAt(): Carbon
    {
        return Carbon::parse($this->date->format('Y-m-d').' '.$this->start_time);
    }

    public function remaining(?int $booked = null): int
    {
        $booked ??= $this->activeVisites()->count();

        return max(0, $this->capacity - $booked);
    }

    public function isBookable(?int $booked = null): bool
    {
        return $this->is_open && $this->startsAt()->isFuture() && $this->remaining($booked) > 0;
    }

    public function label(): string
    {
        return __(':date à :time', [
            'date' => $this->date->locale(app()->getLocale())->translatedFormat('l j F Y'),
            'time' => substr($this->start_time, 0, 5),
        ]);
    }
}
