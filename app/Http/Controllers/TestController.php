<?php

namespace App\Http\Controllers;

use App\Models\Test;
use App\Models\User;
use App\Notifications\NewTestNotification;
use Illuminate\Http\Request;

class TestController extends Controller
{

public function store(Request $request)
{

$request->validate([
'date'=>'required|date',
'time'=>'required' ,
'type'=>'required'
]);

$test = Test::create([

'user_id'=>auth()->id(),
'date'=>$request->date,
'time'=>$request->time,
'type'=>$request->type

]);

// Send notification to all admin users
$adminUsers = User::where('role', 'admin')->get();
$user = auth()->user();

foreach ($adminUsers as $admin) {
    $admin->notify(new NewTestNotification($test, $user));
}

return response()->json([
'message'=>'Test booked successfully',
'test'=>$test
]);

}

public function createSampleTests()
{
    // Clear existing tests
    Test::query()->delete();
    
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

    // Get first user or create sample
    $user = \App\Models\User::first();
    if (!$user) {
        $user = \App\Models\User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => bcrypt('password'),
            'role' => 'client',
            'status' => 'active'
        ]);
    }

    // Create 30 tests
    for ($i = 0; $i < 30; $i++) {
        Test::create([
            'user_id' => $user->id,
            'date' => now()->addDays(rand(1, 30))->format('Y-m-d'),
            'time' => $this->getRandomTimeSlot(),
            'type' => $testTypes[$i],
            'status' => $this->getRandomStatus(),
            'created_at' => now()->subDays(rand(1, 15)),
            'updated_at' => now()
        ]);
    }

    return response()->json([
        'message' => '30 test records created successfully!',
        'count' => 30
    ]);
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