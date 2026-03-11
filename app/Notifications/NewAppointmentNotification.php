<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\BroadcastMessage;

class NewAppointmentNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public $appointment;
    public $user;

    public function __construct($appointment, $user = null)
    {
        $this->appointment = $appointment;
        $this->user = $user ?? $appointment->user;
    }

    public function via($notifiable)
    {
        $channels = ['database'];

        if ($notifiable->notificationSettings?->appointments_email) {
            $channels[] = 'mail';
        }

        return $channels;
    }

    public function toMail($notifiable)
    {
        $date = \Carbon\Carbon::parse($this->appointment->date)->format('M d, Y');
        $time = $this->appointment->time;
        $url = url('/appointments');

        return (new MailMessage)
            ->subject("Appointment Scheduled")
            ->greeting("Hello, {$notifiable->name}!")
            ->line("Your appointment has been scheduled for **{$date}** at **{$time}**.")
            ->line("The status is currently: **{$this->appointment->status}**.")
            ->action('View Appointment Details', $url)
            ->line('Thank you for choosing Optique!');
    }

    public function toDatabase($notifiable)
    {
        $date = \Carbon\Carbon::parse($this->appointment->date)->format('M d, Y');
        return [
            "title" => "Appointment Scheduled",
            "message" => "An appointment has been created for {$date} at {$this->appointment->time}.",
            "appointment_id" => $this->appointment->id,
            "url" => "/appointments",
            "type" => "appointment_new"
        ];
    }

    public function toBroadcast($notifiable)
    {
        return new BroadcastMessage([
            "title" => "New Appointment",
            "message" => "Appointment scheduled for " . $this->appointment->date,
            "appointment_id" => $this->appointment->id,
            "url" => "/appointments"
        ]);
    }

    public function toArray($notifiable)
    {
        return $this->toDatabase($notifiable);
    }
}
