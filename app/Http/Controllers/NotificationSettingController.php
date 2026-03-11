<?php

namespace App\Http\Controllers;

use App\Models\NotificationSetting;
use Illuminate\Http\Request;

class NotificationSettingController extends Controller
{
    /**
     * Get the authenticated user's notification settings.
     * Auto-creates defaults if record doesn't exist yet.
     */
    public function show(Request $request)
    {
        $settings = NotificationSetting::firstOrCreate(
            ['user_id' => $request->user()->id],
            [
                'orders_email'       => true,
                'appointments_email' => true,
                'offers_email'       => true,
            ]
        );

        return response()->json($settings);
    }

    /**
     * Update the authenticated user's notification settings.
     */
    public function update(Request $request)
    {
        $validated = $request->validate([
            'orders_email'       => 'sometimes|boolean',
            'appointments_email' => 'sometimes|boolean',
            'offers_email'       => 'sometimes|boolean',
        ]);

        $settings = NotificationSetting::firstOrCreate(
            ['user_id' => $request->user()->id],
            [
                'orders_email'       => true,
                'appointments_email' => true,
                'offers_email'       => true,
            ]
        );

        $settings->update($validated);

        return response()->json($settings);
    }
}
