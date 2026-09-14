<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Preinscription extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_first_name',
        'student_last_name',
        'birth_date',
        'cycle',
        'class_level',
        'parent_name',
        'email',
        'phone',
        'message',
        'status',
        'admin_note',
    ];

    protected $casts = [
        'birth_date' => 'date',
    ];
}