<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Coupon extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'type',
        'value',
        'usage_limit',
        'used_count',
        'expires_at',
    ];

    protected $casts = [
        'value' => 'decimal:2',
        'expires_at' => 'datetime',
    ];

    public function couponUsers(): HasMany
    {
        return $this->hasMany(CouponUser::class);
    }

    public function isValid(): bool
    {
        if ($this->expires_at && $this->expires_at->isPast()) {
            return false;
        }

        if ($this->usage_limit && $this->used_count >= $this->usage_limit) {
            return false;
        }

        return true;
    }

    public function canBeUsedByUser($userId): bool
    {
        if (!$this->isValid()) {
            return false;
        }

        return !$this->couponUsers()->where('user_id', $userId)->exists();
    }

    public function calculateDiscount($total): float
    {
        if ($this->type === 'fixed') {
            return min($this->value, $total);
        }

        return $total * ($this->value / 100);
    }

    public function incrementUsage(): void
    {
        $this->increment('used_count');
    }
}
