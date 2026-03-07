<?php

namespace Database\Seeders;

use App\Models\Appointment;
use App\Models\User;
use Illuminate\Database\Seeder;

class AppointmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Clear existing appointments
        Appointment::truncate();

        // Get a sample user or create one if needed
        $user = User::first() ?: User::factory()->create([
            'name' => 'Sample User',
            'email' => 'sample@example.com',
            'password' => bcrypt('password'),
            'role' => 'client',
            'status' => 'active'
        ]);

        $appointmentTypes = [
            'General Consultation',
            'Eye Examination',
            'Contact Lens Fitting',
            'Glaucoma Screening',
            'LASIK Consultation',
            'Pediatric Eye Exam',
            'Diabetic Eye Screening',
            'Dry Eye Assessment',
            'Cataract Evaluation',
            'Retina Examination',
            'Visual Field Test',
            'Color Blindness Test',
            'Eye Pressure Test',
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
            'Reading Vision Assessment',
            'Driving Vision Test',
            'Sports Vision Test',
            'Occupational Vision Screening',
            'Low Vision Rehabilitation',
            'Binocular Vision Test',
            'Eye Coordination Test'
        ];

        $timeSlots = [
            '09:00:00',
            '10:00:00', 
            '11:00:00',
            '13:00:00',
            '14:00:00',
            '15:00:00',
            '16:00:00'
        ];

        // Create 30 appointments with different dates and times
        for ($i = 0; $i < 30; $i++) {
            $type = $appointmentTypes[array_rand($appointmentTypes)];
            $time = $timeSlots[array_rand($timeSlots)];
            
            Appointment::create([
                'user_id' => $user->id,
                'date' => now()->addDays(rand(1, 30))->format('Y-m-d'),
                'time' => $time,
                'status' => 'pending',
                'notes' => $type . ' at ' . $time
            ]);
        }
    }
}
