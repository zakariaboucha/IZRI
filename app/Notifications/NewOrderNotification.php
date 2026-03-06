<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;

class NewOrderNotification extends Notification implements ShouldBroadcast
{

 public $order;

 public function __construct($order)
 {
  $this->order = $order;
 }

 public function via($notifiable)
{
 return ['database','broadcast'];
}

 public function toDatabase($notifiable)
{
    return [
        "title" => "New Order",
        "message" => "Order #".$this->order->id." created",
        "order_id" => $this->order->id,
        "url" => "/orders/".$this->order->id
    ];
}

}