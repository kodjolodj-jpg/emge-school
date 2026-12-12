<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use App\Support\VideoLink;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class Video extends Model
{
    use HasTranslations;

    /** Champs qui peuvent avoir une version anglaise (le premier sert de repère). */
    protected array $translatable = ['title', 'caption'];

    public const UPLOAD_MIMES = 'mp4,webm,mov';

    protected $fillable = [
        'evenement_id', 'title', 'caption', 'category', 'source',
        'path', 'url', 'sort_order', 'is_published', 'user_id',
    ];

    protected $casts = [
        'sort_order' => 'integer',
        'is_published' => 'boolean',
    ];

    protected static function booted(): void
    {
        // Le fichier envoyé disparaît avec la vidéo.
        static::deleting(function (Video $video) {
            if ($video->path) {
                Storage::disk('public')->delete($video->path);
            }
        });
    }

    public function evenement(): BelongsTo
    {
        return $this->belongsTo(Evenement::class);
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('id');
    }

    /** Données envoyées aux pages (publiques et admin). */
    public function present(): array
    {
        $link = $this->source === 'file' ? null : VideoLink::parse($this->url);

        return [
            'id' => $this->id,
            'title' => $this->title,
            'caption' => $this->caption,
            'category' => $this->category,
            'source' => $this->source,
            'src' => $this->source === 'file' ? Storage::disk('public')->url($this->path) : $link['embed'] ?? null,
            'url' => $this->url,
            'thumbnail' => $link['thumbnail'] ?? null,
            'is_published' => $this->is_published,
            'translations' => request()->is('admin', 'admin/*') ? $this->translations : null,
            'created_at' => $this->created_at?->toISOString(),
        ];
    }
}
