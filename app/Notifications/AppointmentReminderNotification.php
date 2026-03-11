<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\BroadcastMessage;

class AppointmentReminderNotification extends Notification implements ShouldQueue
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
            ->subject("Reminder: Upcoming Appointment in 12 Hours")
            ->greeting("Hello, {$notifiable->name}!")
            ->line("This is a friendly reminder of your upcoming appointment.")
            ->line("**Date:** {$date}")
            ->line("**Time:** {$time}")
            ->action('View Appointment Details', $url)
            ->line('We look forward to seeing you soon!');
    }

    public function toDatabase($notifiable)
    {
        return [
            "title" => "Appointment Reminder",
            "message" => "Reminder: You have an appointment tomorrow at {$this->appointment->time}.",
            "appointment_id" => $this->appointment->id,
            "url" => "/appointments",
            "type" => "appointment_reminder"
        ];
    }

    public function toBroadcast($notifiable)
    {
        return new BroadcastMessage([
            "title" => "Appointment Reminder",
            "message" => "Your appointment is in 12 hours.",
            "appointment_id" => $this->appointment->id,
            "url" => "/appointments"
        ]);
    }

    public function toArray($notifiable)
    {
        return $this->toDatabase($notifiable);
    }
}
