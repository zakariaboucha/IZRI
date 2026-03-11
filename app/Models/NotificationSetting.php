<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NotificationSetting extends Model
{
    protected $fillable = [
        'user_id',
        'orders_email',
        'appointments_email',
        'offers_email',
    ];

    protected $casts = [
        'orders_email'       => 'boolean',
        'appointments_email' => 'boolean',
        'offers_email'       => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
