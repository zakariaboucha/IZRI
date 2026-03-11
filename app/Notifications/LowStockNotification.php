<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class LowStockNotification extends Notification
{
 public $product;

 public function __construct($product)
 {
   $this->product = $product;
 }

 public function via($notifiable)
 {
   return ['database'];
 }

 public function toDatabase($notifiable)
 {
   return [
     "title" => "Low Stock",
     "message" => $this->product->name." stock is low",
     "product_id" => $this->product->id,
     "url" => "/admin/low-stock",
     "type" => "stock_low"
   ];
 }
}