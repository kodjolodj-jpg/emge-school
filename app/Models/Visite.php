<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Visite extends Model
{
    use HasFactory;

    protected $fillable = [
        'locale',
        'visit_slot_id',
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

    public function slot(): BelongsTo
    {
        return $this->belongsTo(VisitSlot::class, 'visit_slot_id');
    }
}
