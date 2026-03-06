<?php

namespace App\Listeners;

use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Support\Facades\Notification;
use App\Notifications\NewUserRegisteredNotification;

class SendNewUserNotification
{
    public function handle(Registered $event): void
    {
        $user = $event->user;
        
        // Ensure user is a User model instance
        if (!$user instanceof \App\Models\User) {
            return;
        }
        
        // Check if notification already exists for this user registration
        $existingNotification = \Illuminate\Notifications\DatabaseNotification::where('data->user_id', $user->id)
            ->where('data->type', 'new_user_registration')
            ->first();
        
        if ($existingNotification) {
            return; // Don't create duplicate notification
        }
        
        // Get first admin user to create the notification
        $admin = User::where('role', 'admin')->first();
        
        if ($admin) {
            // Send notification with user_id and type for deduplication
            Notification::send($admin, new NewUserRegisteredNotification($user));
        }
    }
}
