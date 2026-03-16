<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'coupon_id',
        'name',
        'email', 
        'phone',
        'address',
        'city',
        'order_notes',
        'sub_total',
        'discount',
        'total_price',
        'status',
    ];

    // Relationships

    // An order belongs to a user
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // An order can belong to a coupon
    public function coupon()
    {
        return $this->belongsTo(Coupon::class);
    }

    // An order has many order items
    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    // Alias for orderItems (used in OrderController)
    public function items()
    {
        return $this->orderItems();
    }
}