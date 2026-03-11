<?php

namespace App\Console\Commands;

use App\Models\Appointment;
use App\Notifications\AppointmentReminderNotification;
use Carbon\Carbon;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

class SendAppointmentReminders extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'appointments:send-reminders';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send 12-hour reminder notifications for upcoming appointments.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        // Target: Appointments happening between 11.5 and 12.5 hours from now
        $start = Carbon::now()->addHours(11)->addMinutes(30);
        $end = Carbon::now()->addHours(12)->addMinutes(30);

        $this->info("Checking for appointments between {$start} and {$end}...");

        // Fetch pending/confirmed appointments that haven't received a reminder
        $appointments = Appointment::where('status', 'confirmed')
            ->where('reminder_sent', false)
            ->get();

        $count = 0;
        foreach ($appointments as $appointment) {
            // Combine date and time strings into a Carbon instance
            // Assuming date is 'YYYY-MM-DD' and time is 'HH:MM'
            try {
                $appointmentDateTime = Carbon::parse($appointment->date . ' ' . $appointment->time);

                if ($appointmentDateTime->between($start, $end)) {
                    if ($appointment->user) {
                        $appointment->user->notify(new AppointmentReminderNotification($appointment));
                        $appointment->update(['reminder_sent' => true]);
                        $count++;
                    }
                }
            } catch (\Exception $e) {
                $this->error("Failed to parse date/time for appointment #{$appointment->id}: " . $e->getMessage());
            }
        }

        $this->info("Reminder notifications sent to {$count} users.");
    }
}
