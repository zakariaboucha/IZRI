<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\NewsletterSubscriber;
use App\Mail\WelcomeCouponMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;

class NewsletterController extends Controller
{
    public function subscribe(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email'
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => 'Invalid email format.'], 400);
        }

        $email = $request->input('email');
        $ip = $request->ip();

        // Check if email already exists
        $emailExists = NewsletterSubscriber::where('email', $email)->first();
        if ($emailExists) {
            return response()->json(['message' => 'This email is already subscribed.'], 400);
        }

        // Check if IP already subscribed
        $ipExists = NewsletterSubscriber::where('ip_address', $ip)->first();
        if ($ipExists) {
            return response()->json(['message' => 'This IP address has already been used to subscribe.'], 400);
        }

        // Generate unique coupon code
        $coupon = 'WELCOME-' . \Illuminate\Support\Str::upper(\Illuminate\Support\Str::random(6));
        
        // Ensure uniqueness just in case
        while(NewsletterSubscriber::where('coupon_code', $coupon)->exists()) {
             $coupon = 'WELCOME-' . \Illuminate\Support\Str::upper(\Illuminate\Support\Str::random(6));
        }

        NewsletterSubscriber::create([
            'email' => $email,
            'ip_address' => $ip,
            'coupon_code' => $coupon,
            'used' => false
        ]);

        // Send welcome email with coupon code
        Mail::to($email)->send(new WelcomeCouponMail($coupon));

        return response()->json([
            'message' => 'Successfully subscribed! Check your email for your 10% discount.'
        ], 200);
    }
}
