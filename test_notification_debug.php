<?php

use Illuminate\Support\Facades\Route;

// Test route to trigger notification
Route::get('/test-notification', function() {
    // Check if we have admin users
    $adminUsers = \App\Models\User::where('role', 'admin')->get();
    $allUsers = \App\Models\User::all();
    $tests = \App\Models\Test::all();
    
    $data = [
        'admin_users_count' => $adminUsers->count(),
        'all_users_count' => $allUsers->count(),
        'tests_count' => $tests->count(),
        'admin_users' => $adminUsers->pluck('id', 'name'),
        'first_test' => $tests->first(),
    ];
    
    // Try to send notification if we have data
    if ($adminUsers->count() > 0 && $tests->count() > 0) {
        $admin = $adminUsers->first();
        $test = $tests->first();
        
        try {
            $admin->notify(new \App\Notifications\NewTestNotification($test, $test->user));
            $data['notification_sent'] = true;
            $data['message'] = 'Test notification sent successfully!';
        } catch (\Exception $e) {
            $data['notification_sent'] = false;
            $data['error'] = $e->getMessage();
        }
    } else {
        $data['notification_sent'] = false;
        $data['message'] = 'No admin users or tests found';
    }
    
    return response()->json($data);
});
