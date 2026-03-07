<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Test;
use App\Models\User;
use App\Notifications\NewTestNotification;

class TestSeeder extends Seeder
{
    public function run(): void
    {
        // Get a sample user or create one if needed
        $user = User::first() ?: User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => bcrypt('password'),
            'role' => 'client',
            'status' => 'active'
        ]);

        // Get admin users for notifications
        $adminUsers = User::where('role', 'admin')->get();

        $testTypes = [
            'Visual Acuity Test',
            'Color Blindness Test', 
            'Eye Pressure Test',
            'Glaucoma Screening',
            'Retina Examination',
            'Contact Lens Fitting',
            'Cataract Evaluation',
            'LASIK Consultation',
            'Pediatric Eye Exam',
            'Diabetic Eye Screening',
            'Dry Eye Assessment',
            'Macular Degeneration Test',
            'Corneal Topography',
            'Pupil Dilation Exam',
            'Depth Perception Test',
            'Peripheral Vision Test',
            'Night Vision Test',
            'Digital Eye Strain Test',
            'Bifocal Lens Consultation',
            'Progressive Lens Fitting',
            'Computer Vision Syndrome Test',
            'Allergy Eye Test',
            'Intraocular Pressure Test',
            'Optic Nerve Evaluation',
            'Visual Field Test',
            'Contrast Sensitivity Test',
            'Reading Vision Assessment',
            'Driving Vision Test',
            'Sports Vision Test',
            'Occupational Vision Screening',
            'Low Vision Rehabilitation',
            'Binocular Vision Test',
            'Eye Coordination Test'
        ];

        // Create 30 tests with different dates and times
        for ($i = 0; $i < 30; $i++) {
            $test = Test::create([
                'user_id' => $user->id,
                'date' => now()->addDays(rand(1, 30))->format('Y-m-d'),
                'time' => $this->getRandomTimeSlot(),
                'type' => $testTypes[array_rand($testTypes)],
                'status' => $this->getRandomStatus(),
                'created_at' => now()->subDays(rand(1, 15)),
                'updated_at' => now()
            ]);

            // Send notification to all admin users for each test
            foreach ($adminUsers as $admin) {
                $admin->notify(new NewTestNotification($test, $user));
            }
        }
    }

    private function getRandomTimeSlot(): string
    {
        $timeSlots = [
            'Morning 09:00 - 10:00',
            'Morning 10:00 - 11:00', 
            'Morning 11:00 - 12:00',
            'Afternoon 13:00 - 14:00',
            'Afternoon 14:00 - 15:00',
            'Afternoon 15:00 - 16:00',
            'Afternoon 16:00 - 17:00'
        ];

        return $timeSlots[array_rand($timeSlots)];
    }

    private function getRandomStatus(): string
    {
        $statuses = ['pending', 'confirmed', 'cancelled'];
        return $statuses[array_rand($statuses)];
    }
}
