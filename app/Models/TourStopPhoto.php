<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class TourStopPhoto extends Model
{
    protected $fillable = ['tour_stop_id', 'path', 'caption', 'position'];

    protected $casts = ['position' => 'integer'];

    public function stop(): BelongsTo
    {
        return $this->belongsTo(TourStop::class, 'tour_stop_id');
    }

    public function url(): string
    {
        return Storage::disk('public')->url($this->path);
    }
}
