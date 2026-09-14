<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $fillable = [
        'school_name',
        'school_short_name',
        'slogan',
        'logo',

        'email',
        'phone',
        'phone_secondary',
        'address',
        'city',
        'country',

        'opening_hours',

        'facebook',
        'instagram',
        'youtube',
        'whatsapp',

        'footer_description',
    ];

    public static function current(): self
    {
        return static::firstOrCreate(
            [],
            [
                'school_name' =>
                    'Complexe Scolaire Bilingue E.M.G.E',

                'school_short_name' =>
                    'E.M.G.E',

                'country' =>
                    'Togo',
            ]
        );
    }
}