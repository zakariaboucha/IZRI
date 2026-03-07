<?php

use Illuminate\Support\Facades\Route;

// Create admin user if not exists
Route::get('/create-admin', function() {
    $admin = \App\Models\User::where('role', 'admin')->first();
    
    if (!$admin) {
        $admin = \App\Models\User::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => bcrypt('password'),
            'role' => 'admin',
            'status' => 'active',
            'phone' => '1234567890',
            'address' => 'Admin Office'
        ]);
        
        return response()->json([
            'message' => 'Admin user created successfully!',
            'admin' => $admin
        ]);
    }
    
    return response()->json([
        'message' => 'Admin user already exists',
        'admin' => $admin
    ]);
});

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
