<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $fillable = [
        'site_name',
        'email',
        'phone',
        'address',
        'description',
        'facebook_url',
        'instagram_url',
        'twitter_url',
        'linkedin_url',
    ];
}
