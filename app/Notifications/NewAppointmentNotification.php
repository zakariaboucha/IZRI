<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewAppointmentNotification extends Notification
{
    public $appointment;
    public $user;

    public function __construct($appointment, $user)
    {
        $this->appointment = $appointment;
        $this->user = $user;
    }

    public function via($notifiable)
    {
        return ['database', 'broadcast'];
    }

    public function toDatabase($notifiable)
    {
        return [
            "title" => "New Appointment Created",
            "message" => $this->user->name . " has created a new appointment for " . $this->appointment->date . " at " . $this->appointment->time,
            "user_id" => $this->user->id,
            "appointment_id" => $this->appointment->id,
            "url" => "/admin/appointments"
        ];
    }

    public function toBroadcast($notifiable)
    {
        return new \Illuminate\Notifications\Messages\BroadcastMessage([
            "title" => "New Appointment Created",
            "message" => $this->user->name . " has created a new appointment for " . $this->appointment->date . " at " . $this->appointment->time,
            "user_id" => $this->user->id,
            "appointment_id" => $this->appointment->id,
            "url" => "/admin/appointments"
        ]);
    }
}
