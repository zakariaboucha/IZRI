<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewUserNotification extends Notification
{
 public $user;

 public function __construct($user)
 {
   $this->user = $user;
 }

 public function via($notifiable)
 {
   return ['database'];
 }

 public function toDatabase($notifiable)
 {
   return [
     "title" => "New User Registered",
     "message" => $this->user->name." has registered",
     "user_id" => $this->user->id,
     "url" => "/users/".$this->user->id
   ];
 }

 public function toBroadcast($notifiable)
 {
   return new \Illuminate\Notifications\Messages\BroadcastMessage([
     'title' => 'New User Registered',
     'message' => $this->user->name.' has registered',
     'user_id' => $this->user->id,
     'url' => '/users/'.$this->user->id
   ]);
 }
}