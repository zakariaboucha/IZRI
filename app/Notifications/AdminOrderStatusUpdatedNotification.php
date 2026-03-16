<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\BroadcastMessage;

class AdminOrderStatusUpdatedNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public $order;
    public $oldStatus;
    public $updateUser;

    /**
     * Create a new notification instance.
     */
    public function __construct($order, $oldStatus, $updateUser)
    {
        $this->order = $order;
        $this->oldStatus = $oldStatus;
        $this->updateUser = $updateUser;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        // Admins only need database and broadcast in this case
        return ['database'];
    }

    /**
     * Get the database representation of the notification.
     */
    public function toDatabase(object $notifiable): array
    {
        $updateUserName = $this->updateUser ? $this->updateUser->name : 'System';
        return [
            "title" => "Order " . ucfirst($this->order->status),
            "message" => "Order #{$this->order->id} status updated from '{$this->oldStatus}' to '{$this->order->status}' by {$updateUserName}.",
            "order_id" => $this->order->id,
            "url" => "/order/{$this->order->id}", // specific order link
            "type" => "admin_order_status"
        ];
    }

    /**
     * Get the broadcastable representation of the notification.
     */
    public function toBroadcast($notifiable)
    {
        $updateUserName = $this->updateUser ? $this->updateUser->name : 'System';
        return new BroadcastMessage([
            "title" => "Order " . ucfirst($this->order->status),
            "message" => "Order #{$this->order->id} status: " . $this->order->status,
            "order_id" => $this->order->id,
            "url" => "/order/{$this->order->id}"
        ]);
    }
    
    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return $this->toDatabase($notifiable);
    }
}
