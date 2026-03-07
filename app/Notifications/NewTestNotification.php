<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewTestNotification extends Notification
{
    public $test;
    public $user;

    public function __construct($test, $user)
    {
        $this->test = $test;
        $this->user = $user;
    }

    public function via($notifiable)
    {
        return ['database', 'broadcast'];
    }

    public function toDatabase($notifiable)
    {
        return [
            "title" => "New Test Created",
            "message" => $this->user->name . " has created a new " . ($this->test->type ?? 'medical') . " test for " . $this->test->date,
            "user_id" => $this->user->id,
            "test_id" => $this->test->id,
            "url" => "/admin/tests"
        ];
    }

    public function toBroadcast($notifiable)
    {
        return new \Illuminate\Notifications\Messages\BroadcastMessage([
            "title" => "New Test Created",
            "message" => $this->user->name . " has created a new " . ($this->test->type ?? 'medical') . " test for " . $this->test->date,
            "user_id" => $this->user->id,
            "test_id" => $this->test->id,
            "url" => "/admin/tests"
        ]);
    }
}
