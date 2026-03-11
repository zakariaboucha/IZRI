<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'price',
        'description',
        'image',
        'stock',
        'category_id',
        'featured',
        'sales_count',
        'low_stock_limit',
    ];

    /**
     * Check if product is low on stock and notify admins if so.
     */
    public function checkStockLevel()
    {
        if ($this->stock <= $this->low_stock_limit) {
            $admins = User::where('role', 'admin')->get();
            foreach ($admins as $admin) {
                // To avoid spamming, we could check if a notification was recently sent,
                // but for now let's just send it.
                $admin->notify(new \App\Notifications\LowStockNotification($this));
            }
        }
    }

    // Accessor to automatically get full image URL
    public function getImageUrlAttribute()
    {
        return $this->image ? asset('storage/' . $this->image) : null;
    }

    // Relationships

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    // A product can be in many order items
    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    // Scope to get only featured products
    public function scopeFeatured($query)
    {
        return $query->where('featured', true);
    }

    // Scope to get bestsellers (products with sales)
    public function scopeBestsellers($query)
    {
        return $query->where('sales_count', '>', 0)->orderBy('sales_count', 'desc');
    }

    // A product can have many offers
    public function offers()
    {
        return $this->hasMany(Offer::class);
    }

    // Method to increment sales count
    public function incrementSalesCount($quantity = 1)
    {
        $this->increment('sales_count', $quantity);
    }
}