<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\User;
use App\Notifications\NewAppointmentNotification;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{

    public function index()
    {
        $appointments = Appointment::with('user')->orderBy('created_at', 'desc')->get();
        return response()->json($appointments);
    }

    public function store(Request $request)
    {

        $request->validate([
        'date'=>'required|date',
        'time'=>'required'
        ]);

        $appointment = Appointment::create([

        'user_id'=>auth()->id(),
        'date'=>$request->date,
        'time'=>$request->time,
        'status'=>'pending',
        'notes'=>$request->notes ?? null

        ]);

        // Send notification to all admin users
        $adminUsers = User::where('role', 'admin')->get();
        $user = auth()->user();

        foreach ($adminUsers as $admin) {
            $admin->notify(new NewAppointmentNotification($appointment, $user));
        }

        return response()->json([
        'message'=>'Appointment booked successfully',
        'appointment'=>$appointment
        ]);

    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status'=>'required|in:pending,confirmed,canceled'
        ]);

        $appointment = Appointment::find($id);
        
        if (!$appointment) {
            return response()->json(['message' => 'Appointment not found'], 404);
        }

        $appointment->update([
            'status'=>$request->status
        ]);

        return response()->json([
            'message'=>'Appointment status updated successfully',
            'appointment'=>$appointment
        ]);

    }

    public function destroy($id)
    {
        $appointment = Appointment::find($id);
        
        if (!$appointment) {
            return response()->json(['message' => 'Appointment not found'], 404);
        }

        $appointment->delete();

        return response()->json([
            'message'=>'Appointment deleted successfully'
        ]);

    }

    public function createSampleAppointments()
    {
        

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

        $statuses = ['pending', 'confirmed', 'canceled'];

        // Create 30 appointments with different dates and times
   
            $appointment = Appointment::create([
                'user_id' => $user->id,
                'date' => now()->addDays(rand(1, 30))->format('Y-m-d'),
                'time' => $timeSlots[array_rand($timeSlots)],
                'status' => $statuses[array_rand($statuses)],
                'notes' => 'Sample appointment notes for testing',
                'created_at' => now()->subDays(rand(1, 15)),
                'updated_at' => now()
            ]);
            
            // Send notification for each created appointment
            $adminUsers = User::where('role', 'admin')->get();
            foreach ($adminUsers as $admin) {
                $admin->notify(new NewAppointmentNotification($appointment, $user));
            }
        
        return response()->json([
            'message' => ' sample appointments created successfully',
        ]);
    }
}
