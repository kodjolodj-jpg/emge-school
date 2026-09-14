<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Visite extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'student_name',
        'cycle',
        'preferred_date',
        'preferred_time',
        'message',
        'status',
        'admin_note',
        'confirmed_date',
        'confirmed_time',
        'reminder_sent_at',
    ];

    protected $casts = [
        'preferred_date' => 'date',
        'confirmed_date' => 'date',
        'reminder_sent_at' => 'datetime',
    ];
}