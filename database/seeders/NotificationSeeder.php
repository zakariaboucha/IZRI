<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Notifications\DatabaseNotification;

class NotificationSeeder extends Seeder
{
    public function run()
    {
        // Get admin user
        $admin = User::where('email', 'klipklaps100@gmail.com')->first();
        
        if (!$admin) {
            $admin = User::first();
        }

        // Create test notifications
        $notifications = [
            [
                'id' => 1,
                'type' => 'App\\Notifications\\NewOrderNotification',
                'notifiable_type' => 'App\\Models\\User',
                'notifiable_id' => $admin->id,
                'data' => json_encode([
                    'title' => 'New Order',
                    'message' => 'Order #1234 created',
                    'order_id' => 1234,
                    'url' => '/admin/orders',
                    'type' => 'order_new'
                ]),
                'read_at' => null,
                'created_at' => now()->subMinutes(5),
                'updated_at' => now()->subMinutes(5),
            ],
            [
                'id' => 2,
                'type' => 'App\\Notifications\\OrderStatusUpdatedNotification',
                'notifiable_type' => 'App\\Models\\User',
                'notifiable_id' => $admin->id,
                'data' => json_encode([
                    'title' => 'Order Status Updated',
                    'message' => 'Order #1235 is now shipped',
                    'order_id' => 1235,
                    'url' => '/admin/orders',
                    'type' => 'admin_order_status'
                ]),
                'read_at' => now()->subHour(),
                'created_at' => now()->subHour(),
                'updated_at' => now()->subHour(),
            ],
            [
                'id' => 3,
                'type' => 'App\\Notifications\\LowStockNotification',
                'notifiable_type' => 'App\\Models\\User',
                'notifiable_id' => $admin->id,
                'data' => json_encode([
                    'title' => 'Low Stock',
                    'message' => 'iPhone 13 stock is low',
                    'product_id' => 42,
                    'url' => '/admin/low-stock',
                    'type' => 'stock_low'
                ]),
                'read_at' => null,
                'created_at' => now()->subDay(),
                'updated_at' => now()->subDay(),
            ],
            [
                'id' => 4,
                'type' => 'App\\Notifications\\NewUserNotification',
                'notifiable_type' => 'App\\Models\\User',
                'notifiable_id' => $admin->id,
                'data' => json_encode([
                    'title' => 'New User Registered',
                    'message' => 'John Doe has registered',
                    'user_id' => 999,
                    'url' => '/users/999'
                ]),
                'read_at' => null,
                'created_at' => now()->subMinutes(30),
                'updated_at' => now()->subMinutes(30),
            ]
        ];

        foreach ($notifications as $notification) {
            DatabaseNotification::updateOrCreate(
                ['id' => $notification['id']],
                $notification
            );
        }

        $this->command->info('Test notifications created!');
    }
}
