<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {

        User::factory()->create([
            'name' => 'zakria',
            'email' => 'klipklaps100@gmail.com',
            'password' => 'zakaria123',
            'role' => 'admin'
        ]);        
        $this->call(NotificationSeeder::class);
        $this->call(OrderSeeder::class);
        $this->call(TestSeeder::class);
        $this->call(AppointmentSeeder::class);
        $this->call(CouponSeeder::class);
        $this->call(ProductSeeder::class);

    }
}
