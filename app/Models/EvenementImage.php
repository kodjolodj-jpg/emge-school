<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EvenementImage extends Model
{
    protected $fillable = [
        'evenement_id',
        'image',
        'caption',
        'sort_order',
    ];

    public function evenement()
    {
        return $this->belongsTo(
            Evenement::class
        );
    }
}
