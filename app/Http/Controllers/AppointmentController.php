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

    public function getBookedSlots(Request $request)
    {
        $request->validate([
            'date' => 'required|date'
        ]);

        $bookedSlots = Appointment::where('date', $request->date)
            ->where('status', '!=', 'canceled')
            ->pluck('time')
            ->map(function ($time) {
                return date('H:i', strtotime($time));
            })
            ->toArray();

        return response()->json($bookedSlots);
    }

    public function store(Request $request)
    {

        $request->validate([
            'date'=>'required|date',
            'time'=>'required',
            'type'=>'required|string'
        ]);

        // Check if the slot is already booked
        $exists = Appointment::where('date', $request->date)
            ->where('time', $request->time)
            ->where('status', '!=', 'canceled')
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'This time slot is already booked.'
            ], 422);
        }

        $appointment = Appointment::create([

            'user_id'=>auth()->id(),
            'type'=>$request->type,
            'date'=>$request->date,
            'time'=>$request->time,
            'status'=>'pending',
            'notes'=>$request->notes ?? null

        ]);

        // Send notification to all admin users
        $adminUsers = User::where('role', 'admin')->get();
        $user = auth()->user();

        foreach ($adminUsers as $admin) {
            try {
                $admin->notify(new NewAppointmentNotification($appointment, $user));
            } catch (\Exception $e) {
                \Illuminate\Support\Facades\Log::error("Failed to send admin appointment notification: " . $e->getMessage());
            }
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

        // Notify the user
        if ($appointment->user) {
            try {
                $appointment->user->notify(new \App\Notifications\AppointmentStatusUpdatedNotification($appointment));
            } catch (\Exception $e) {
                \Illuminate\Support\Facades\Log::error("Failed to send appointment notification: " . $e->getMessage());
            }
        }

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

    public function getUserAppointments()
    {
        $appointments = auth()->user()->appointments()
            ->orderBy('date', 'desc')
            ->orderBy('time', 'desc')
            ->get();

        return response()->json($appointments);
    }

    public function userCancelAppointment($id)
    {
        $appointment = Appointment::where('id', $id)
            ->where('user_id', auth()->id())
            ->first();

        if (!$appointment) {
            return response()->json(['message' => 'Appointment not found or unauthorized'], 404);
        }

        if ($appointment->status !== 'pending') {
            return response()->json(['message' => 'Only pending appointments can be canceled'], 422);
        }

        $appointment->update(['status' => 'canceled']);

        return response()->json(['message' => 'Appointment canceled successfully', 'appointment' => $appointment]);
    }

    public function userDeleteAppointment($id)
    {
        $appointment = Appointment::where('id', $id)
            ->where('user_id', auth()->id())
            ->first();

        if (!$appointment) {
            return response()->json(['message' => 'Appointment not found or unauthorized'], 404);
        }

        if ($appointment->status !== 'canceled') {
            return response()->json(['message' => 'Only canceled appointments can be deleted'], 422);
        }

        $appointment->delete();

        return response()->json(['message' => 'Appointment deleted successfully']);
    }
}
