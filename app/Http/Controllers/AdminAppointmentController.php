<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Illuminate\Http\Request;

class AdminAppointmentController extends Controller
{

public function index()
{
    $appointments = Appointment::with('user')->latest()->get();
    return response()->json($appointments);
}

public function updateStatus(Request $request, $id)
{
    $appointment = Appointment::findOrFail($id);

    $appointment->update([
        'status' => $request->status
    ]);

    // Notify the user
    if ($appointment->user) {
        $appointment->user->notify(new \App\Notifications\AppointmentStatusUpdatedNotification($appointment));
    }

    return response()->json([
        'message' => 'Status updated',
        'appointment' => $appointment
    ]);
}
}
