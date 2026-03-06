<?php

require_once 'vendor/autoload.php';

use App\Models\User;

// Check if user 1 has admin role
$user = User::find(1);
if ($user) {
    echo "User ID: " . $user->id . "\n";
    echo "Name: " . $user->name . "\n";
    echo "Email: " . $user->email . "\n";
    echo "Role: " . ($user->role ?? 'NULL') . "\n";
    
    if ($user->role === 'admin') {
        echo "✅ User is ADMIN\n";
    } else {
        echo "❌ User is NOT admin. Current role: " . ($user->role ?? 'NULL') . "\n";
        echo "Update with: UPDATE users SET role = 'admin' WHERE id = 1;\n";
    }
} else {
    echo "❌ User not found\n";
}
