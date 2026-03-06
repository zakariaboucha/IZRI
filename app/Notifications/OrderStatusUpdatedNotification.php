<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\BroadcastMessage;

class OrderStatusUpdatedNotification extends Notification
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
     "title" => "Order Status Updated",
     "message" => "Order #".$this->order->id." is now ".$this->order->status,
     "order_id" => $this->order->id,
     "url" => "/orders/".$this->order->id
   ];
 }

 public function toArray($notifiable)
 {
   return [
     "title" => "Order Status Updated",
     "message" => "Order #".$this->order->id." is now ".$this->order->status,
     "order_id" => $this->order->id,
     "url" => "/orders/".$this->order->id
   ];
 }

 public function toBroadcast($notifiable)
 {
   return new BroadcastMessage([
     "title" => "Order Status Updated",
     "message" => "Order #".$this->order->id." is now ".$this->order->status,
     "order_id" => $this->order->id,
     "url" => "/orders/".$this->order->id
   ]);
 }
}
