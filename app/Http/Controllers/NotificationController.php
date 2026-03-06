<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotificationController extends Controller
{

 public function index(Request $request)
 {
   try {
       if (!auth()->check()) {
           return response()->json(['error' => 'Unauthenticated'], 401);
       }
       
       // Only admins can see notifications
       if (auth()->user()->role !== 'admin') {
           return response()->json(['error' => 'Unauthorized'], 403);
       }
       
       // Get all notifications for admin users (shared notifications)
       $notifications = \Illuminate\Notifications\DatabaseNotification::whereHas('notifiable', function($query) {
           $query->where('role', 'admin');
       })
       ->orderBy('created_at', 'desc')
       ->get();
       
       // Decode JSON data for each notification
       $notifications->each(function ($notification) {
           if (is_string($notification->data)) {
               $notification->data = json_decode($notification->data, true);
           }
       });
       
       return response()->json($notifications);
   } catch (\Exception $e) {
       return response()->json([
           'error' => 'Failed to fetch notifications',
           'message' => $e->getMessage()
       ], 500);
   }
 }

 public function markAsRead(Request $request, $id)
 {
   try {
       if (!auth()->check() || auth()->user()->role !== 'admin') {
           return response()->json(['error' => 'Unauthorized'], 403);
       }
       
       $notification = \Illuminate\Notifications\DatabaseNotification::findOrFail($id);
       $notification->markAsRead();

       return response()->json([
        "message"=>"Notification read"
       ]);
   } catch (\Exception $e) {
       return response()->json([
           'error' => 'Failed to mark notification as read',
           'message' => $e->getMessage()
       ], 500);
   }
 }
 public function markAll()
    {
        try {
            if (!auth()->check() || auth()->user()->role !== 'admin') {
                return response()->json(['error' => 'Unauthorized'], 403);
            }
            
            // Mark all admin notifications as read
            \Illuminate\Notifications\DatabaseNotification::whereHas('notifiable', function($query) {
                $query->where('role', 'admin');
            })->whereNull('read_at')->update(['read_at' => now()]);

            return response()->json(['success'=>true]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to mark all notifications as read',
                'message' => $e->getMessage()
            ], 500);
        }
    }
 public function destroy(Request $request,$id)
 {
   try {
       if (!auth()->check() || auth()->user()->role !== 'admin') {
           return response()->json(['error' => 'Unauthorized'], 403);
       }
       
       $notification = \Illuminate\Notifications\DatabaseNotification::findOrFail($id);
       $notification->delete();

       return response()->json([
        "message"=>"Notification deleted"
       ]);
   } catch (\Exception $e) {
       return response()->json([
           'error' => 'Failed to delete notification',
           'message' => $e->getMessage()
       ], 500);
   }
 }

}
