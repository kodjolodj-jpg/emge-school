<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Evenement extends Model
{
    use HasFactory;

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