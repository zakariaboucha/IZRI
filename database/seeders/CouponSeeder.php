<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Coupon;

class CouponSeeder extends Seeder
{
    public function run(): void
    {
        $coupons = [
            [
                'code' => 'WELCOME10',
                'type' => 'percentage',
                'value' => 10.00,
                'usage_limit' => 100,
                'expires_at' => now()->addMonths(6),
            ],
            [
                'code' => 'SAVE20',
                'type' => 'fixed',
                'value' => 20.00,
                'usage_limit' => 50,
                'expires_at' => now()->addMonths(3),
            ],
            [
                'code' => 'FIRSTORDER',
                'type' => 'percentage',
                'value' => 15.00,
                'usage_limit' => 200,
                'expires_at' => now()->addYear(),
            ],
            [
                'code' => 'FLASH50',
                'type' => 'percentage',
                'value' => 50.00,
                'usage_limit' => 20,
                'expires_at' => now()->addWeeks(2),
            ],
            [
                'code' => 'SUMMER25',
                'type' => 'fixed',
                'value' => 25.00,
                'usage_limit' => null,
                'expires_at' => now()->addMonths(2),
            ],
        ];

        foreach ($coupons as $coupon) {
            Coupon::create($coupon);
        }
    }
}
