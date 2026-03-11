<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Appointment extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'type',
        'date',
        'time',
        'status',
        'notes',
        'reminder_sent'
    ];

    // Relationships

    // Belongs to a user
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}