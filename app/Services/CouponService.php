<?php

namespace App\Services;

use App\Models\Coupon;
use App\Models\CouponUser;
use Exception;

class CouponService
{
    public function validateCoupon(string $code, float $total, ?int $userId = null): array
    {
        $code = strtoupper($code);

        if (str_starts_with($code, 'WELCOME-')) {
            $subscriber = \App\Models\NewsletterSubscriber::where('coupon_code', $code)->first();
            
            if (!$subscriber) {
                throw new Exception('Coupon code not found.');
            }
            if ($subscriber->used) {
                throw new Exception('This welcome coupon has already been used.');
            }

            $discount = $total * 0.10;
            
            $dummyCoupon = new Coupon([
                'code' => $code,
                'type' => 'percentage',
                'value' => 10
            ]);
            $dummyCoupon->id = null; // Important so it assigns null to coupon_id in orders

            return [
                'valid' => true,
                'coupon' => $dummyCoupon,
                'discount' => $discount,
                'new_total' => $total - $discount,
                'message' => 'Welcome coupon applied successfully!',
                'is_welcome' => true,
                'subscriber' => $subscriber
            ];
        }

        $coupon = Coupon::where('code', $code)->first();

        if (!$coupon) {
            throw new Exception('Coupon code not found.');
        }

        if (!$coupon->isValid()) {
            if ($coupon->expires_at && $coupon->expires_at->isPast()) {
                throw new Exception('Coupon has expired.');
            }
            if ($coupon->usage_limit && $coupon->used_count >= $coupon->usage_limit) {
                throw new Exception('Coupon has reached its usage limit.');
            }
        }

        if ($userId && !$coupon->canBeUsedByUser($userId)) {
            throw new Exception('You have already used this coupon.');
        }

        $discount = $coupon->calculateDiscount($total);
        $newTotal = $total - $discount;

        return [
            'valid' => true,
            'coupon' => $coupon,
            'discount' => $discount,
            'new_total' => $newTotal,
            'message' => 'Coupon applied successfully!'
        ];
    }

    public function applyCoupon(string $code, float $total, ?int $userId = null): array
    {
        $validation = $this->validateCoupon($code, $total, $userId);

        if (!$validation['valid']) {
            throw new Exception($validation['message']);
        }

        if (isset($validation['is_welcome']) && $validation['is_welcome']) {
            $subscriber = $validation['subscriber'];
            $subscriber->update(['used' => true]);
            
            return [
                'success' => true,
                'coupon' => $validation['coupon'],
                'discount' => $validation['discount'],
                'new_total' => $validation['new_total'],
                'message' => $validation['message']
            ];
        }

        $coupon = $validation['coupon'];
        $discount = $validation['discount'];
        $newTotal = $validation['new_total'];

        if ($userId) {
            CouponUser::create([
                'coupon_id' => $coupon->id,
                'user_id' => $userId,
            ]);
        }

        $coupon->incrementUsage();

        return [
            'success' => true,
            'coupon' => $coupon,
            'discount' => $discount,
            'new_total' => $newTotal,
            'message' => 'Coupon applied successfully!'
        ];
    }

    public function generateUniqueCode(): string
    {
        do {
            $code = strtoupper(substr(md5(uniqid(mt_rand(), true)), 0, 8));
        } while (Coupon::where('code', $code)->exists());

        return $code;
    }

    public function getCouponStats(Coupon $coupon): array
    {
        $totalUses = $coupon->couponUsers()->count();
        $uniqueUsers = $coupon->couponUsers()->distinct('user_id')->count('user_id');
        $totalDiscount = 0;

        foreach ($coupon->couponUsers as $couponUser) {
            $order = $couponUser->user->orders()->where('created_at', '>=', $couponUser->used_at)->first();
            if ($order) {
                $totalDiscount += $coupon->calculateDiscount($order->total_price);
            }
        }

        return [
            'total_uses' => $totalUses,
            'unique_users' => $uniqueUsers,
            'total_discount_given' => $totalDiscount,
            'remaining_uses' => $coupon->usage_limit ? $coupon->usage_limit - $totalUses : null,
        ];
    }
}
