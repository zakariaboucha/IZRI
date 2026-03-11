<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\BroadcastMessage;

class AppointmentStatusUpdatedNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public $appointment;

    public function __construct($appointment)
    {
        $this->appointment = $appointment;
    }

    public function via($notifiable)
    {
        $channels = ['database'];

        if (in_array($this->appointment->status, ['confirmed', 'canceled']) && $notifiable->notificationSettings?->appointments_email) {
            $channels[] = 'mail';
        }

        return $channels;
    }

    public function toMail($notifiable)
    {
        $status = ucfirst($this->appointment->status);
        $date = \Carbon\Carbon::parse($this->appointment->date)->format('M d, Y');
        $time = $this->appointment->time;
        $url = url('/appointments');

        $message = (new MailMessage)
            ->subject("Appointment Status Update: {$status}")
            ->greeting("Hello, {$notifiable->name}!")
            ->line("Your appointment scheduled for **{$date}** at **{$time}** has been **{$status}**.");

        if ($this->appointment->status === 'confirmed') {
            $message->line("We look forward to seeing you!");
        }

        return $message
            ->action('View Appointments', $url)
            ->line('If you have any questions, please contact us.');
    }

    public function toDatabase($notifiable)
    {
        return [
            "title" => "Appointment " . ucfirst($this->appointment->status),
            "message" => "Your appointment on " . $this->appointment->date . " is now " . $this->appointment->status . ".",
            "appointment_id" => $this->appointment->id,
            "url" => "/appointments",
            "type" => "appointment_status"
        ];
    }

    public function toBroadcast($notifiable)
    {
        return new BroadcastMessage([
            "title" => "Appointment Update",
            "message" => "Appointment status: " . $this->appointment->status,
            "appointment_id" => $this->appointment->id,
            "url" => "/appointments"
        ]);
    }

    public function toArray($notifiable)
    {
        return $this->toDatabase($notifiable);
    }
}
