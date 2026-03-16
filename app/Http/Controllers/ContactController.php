<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Models\Setting;
use App\Mail\ContactMessage;

class ContactController extends Controller
{
    public function submit(Request $request)
    {
        $validated = $request->validate([
            'fullName' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'subject' => 'required|string|max:255',
            'message' => 'required|string|max:5000',
        ]);

        try {
            // Get recipient email from settings
            $setting = Setting::first();
            $recipient = $setting ? $setting->email : config('mail.from.address');

            if (!$recipient) {
                return response()->json([
                    'message' => 'The contact email is not configured.',
                ], 500);
            }

            // Send mail
            Mail::to($recipient)->send(new ContactMessage($validated));

            return response()->json([
                'message' => 'Your message has been sent successfully!',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to send message: ' . $e->getMessage(),
            ], 500);
        }
    }
}
