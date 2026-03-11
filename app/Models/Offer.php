<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Offer extends Model
{
    use HasFactory;

    protected $fillable = [
        'product_id',
        'title',
        'description',
        'discount_amount',
        'discount_percent',
        'start_at',
        'end_at',
        'active',
    ];

    protected $casts = [
        'start_at'         => 'datetime',
        'end_at'           => 'datetime',
        'active'           => 'boolean',
        'discount_amount'  => 'float',
        'discount_percent' => 'float',
    ];

    /* ── Relationships ───────────────────────────────────── */

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    /* ── Scopes ──────────────────────────────────────────── */

    /**
     * Only offers that are active AND currently within their date window.
     */
    public function scopeCurrentlyActive($query)
    {
        return $query->where('active', true)
                     ->where('start_at', '<=', now())
                     ->where('end_at', '>=', now());
    }
}
