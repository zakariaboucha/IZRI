<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\BroadcastMessage;

class OrderStatusUpdatedNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public $order;

    public function __construct($order)
    {
        $this->order = $order;
    }

    public function via($notifiable)
    {
        $channels = ['database'];

        // If the user has a notificationSettings relationship and orders_email is enabled,
        // and only for confirmed or canceled statuses.
        if (in_array($this->order->status, ['confirmed', 'canceled']) && $notifiable->notificationSettings?->orders_email) {
            $channels[] = 'mail';
        }

        return $channels;
    }

    public function toMail($notifiable)
    {
        $status = ucfirst($this->order->status);
        $url = url('/orders/' . $this->order->id);

        return (new MailMessage)
            ->subject("Order Status Update: #{$this->order->id}")
            ->greeting("Hello, {$notifiable->name}!")
            ->line("The status of your order #{$this->order->id} has been updated to: **{$status}**.")
            ->action('View Order Details', $url)
            ->line('Thank you for shopping with us!');
    }

    public function toDatabase($notifiable)
    {
        return [
            "title" => "Order " . ucfirst($this->order->status),
            "message" => "Your order #{$this->order->id} is now " . $this->order->status . ".",
            "order_id" => $this->order->id,
            "url" => "/order/{$this->order->id}",
            "type" => "order_status"
        ];
    }

    public function toBroadcast($notifiable)
    {
        return new BroadcastMessage([
            "title" => "Order Update",
            "message" => "Order #{$this->order->id} status: " . $this->order->status,
            "order_id" => $this->order->id,
            "url" => "/order/{$this->order->id}"
        ]);
    }

    public function toArray($notifiable)
    {
        return $this->toDatabase($notifiable);
    }
}
