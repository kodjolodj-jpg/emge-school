<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Evenement extends Model
{
    use HasFactory, HasTranslations;

    /** Champs qui peuvent avoir une version anglaise (le premier sert de repère). */
    protected array $translatable = ['title', 'excerpt', 'description', 'location'];

    protected $fillable = [
        'title',
        'slug',
        'category',
        'excerpt',
        'description',
        'event_date',
        'start_time',
        'end_time',
        'location',
        'image',
        'is_published',
        'is_featured',
        'published_at',
        'user_id',
    ];

    protected $casts = [
        'event_date' => 'date',
        'is_published' => 'boolean',
        'is_featured' => 'boolean',
        'published_at' => 'datetime',
    ];

    /** Événements visibles sur le site : publiés, et dont la date de publication programmée est passée. */
    public function scopeVisible($query)
    {
        return $query
            ->where('is_published', true)
            ->where(fn ($q) => $q->whereNull('published_at')->orWhere('published_at', '<=', now()));
    }

    /** Vrai si l'événement est publié mais programmé pour plus tard. */
    public function isScheduled(): bool
    {
        return $this->is_published && $this->published_at?->isFuture();
    }

    public function isVisible(): bool
    {
        return $this->is_published && ! $this->isScheduled();
    }

    public function author()
    {
        return $this->belongsTo(
            User::class,
            'user_id'
        );
    }

    /** Première vidéo publiée, utilisée comme visuel quand l'événement n'a pas de photo. */
    public function coverVideo()
    {
        return $this->hasOne(Video::class)
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderBy('id');
    }

    /** Données d'une carte d'événement (pages Événements et Actualités). */
    public function cardData(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'category' => $this->category,
            'excerpt' => $this->excerpt,
            'event_date' => $this->event_date?->format('Y-m-d'),
            'start_time' => $this->start_time,
            'end_time' => $this->end_time,
            'location' => $this->location,
            'image' => $this->image,
            'is_featured' => $this->is_featured,
            'video' => $this->cardVideo(),
        ];
    }

    /** Données de vidéo pour les cartes d'événement (null s'il n'y en a pas). */
    public function cardVideo(): ?array
    {
        $video = $this->relationLoaded('coverVideo') ? $this->coverVideo : null;

        if (! $video) {
            return null;
        }

        $data = $video->present();

        return [
            'source' => $data['source'],
            'src' => $data['src'],
            'thumbnail' => $data['thumbnail'],
            'count' => $this->published_videos_count ?? 1,
        ];
    }

    public function videos()
    {
        return $this->hasMany(Video::class)->orderBy('sort_order')->orderBy('id');
    }

    public function images()
    {
        return $this
            ->hasMany(EvenementImage::class)
            ->orderBy('sort_order')
            ->orderBy('id');
    }
}
