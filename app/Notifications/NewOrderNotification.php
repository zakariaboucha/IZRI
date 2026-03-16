<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Notifications\Messages\BroadcastMessage;

class NewOrderNotification extends Notification implements ShouldQueue, ShouldBroadcast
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

        if ($notifiable->notificationSettings?->orders_email) {
            $channels[] = 'mail';
        }

        return $channels;
    }

    public function toMail($notifiable)
    {
        $url = url('/orders/' . $this->order->id);

        return (new MailMessage)
            ->subject("Order Confirmation: #{$this->order->id}")
            ->greeting("Hello, {$notifiable->name}!")
            ->line("Your order #{$this->order->id} has been successfully placed.")
            ->line("Total Amount: $" . number_format($this->order->total_price, 2))
            ->action('View Order Details', $url)
            ->line('Thank you for your purchase!');
    }

    public function toDatabase($notifiable)
    {
        return [
            "title" => "New Order",
            "message" => "Order #{$this->order->id} created successfully.",
            "order_id" => $this->order->id,
            "url" => "/order/{$this->order->id}",
            "type" => "order_new"
        ];
    }

    public function toBroadcast($notifiable)
    {
        return new BroadcastMessage([
            'title' => 'New Order',
            'message' => 'Order #'.$this->order->id.' created',
            'order_id' => $this->order->id,
            'url' => '/order/'.$this->order->id
        ]);
    }

    public function toArray($notifiable)
    {
        return $this->toDatabase($notifiable);
    }
}