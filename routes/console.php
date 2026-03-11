<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

use App\Models\Appointment;
use App\Notifications\AppointmentReminderNotification;
use Illuminate\Support\Facades\Schedule;
use Carbon\Carbon;

Schedule::call(function () {
    // Appointments that are strictly 12 hours from now
    // We check between 12 hours and 12 hours + 5 minutes
    $now = Carbon::now();
    
    $appointments = Appointment::where('status', 'confirmed')
        ->where('reminder_sent', false)
        ->whereDate('date', $now->copy()->addHours(12)->toDateString())
        ->whereTime('time', '>=', $now->copy()->addHours(12)->format('H:i:s'))
        ->whereTime('time', '<=', $now->copy()->addHours(12)->addMinutes(10)->format('H:i:s'))
        ->get();

    foreach ($appointments as $appointment) {
        if ($appointment->user) {
            $appointment->user->notify(new AppointmentReminderNotification($appointment));
            $appointment->update(['reminder_sent' => true]);
        }
    }
})->everyFiveMinutes();
