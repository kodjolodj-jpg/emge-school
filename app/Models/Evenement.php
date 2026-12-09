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