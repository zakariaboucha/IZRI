<?php

namespace App\Notifications;

use App\Models\Offer;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Messages\BroadcastMessage;

class OfferNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(public Offer $offer) {}

    /**
     * Dashboard + broadcast always; mail only if user opted in.
     */
    public function via($notifiable): array
    {
        $channels = ['database'];

        if ($notifiable->notificationSettings?->offers_email) {
            $channels[] = 'mail';
        }

        return $channels;
    }

    public function toMail($notifiable): MailMessage
    {
        $productUrl = url('/product/' . $this->offer->product_id);

        $mail = (new MailMessage)
            ->subject('🎉 New Offer: ' . $this->offer->title)
            ->greeting('Hello ' . $notifiable->name . '!')
            ->line($this->offer->title);

        if ($this->offer->description) {
            $mail->line($this->offer->description);
        }

        if ($this->offer->discount_percent) {
            $mail->line('🏷️ Save ' . $this->offer->discount_percent . '% on this product!');
        } elseif ($this->offer->discount_amount) {
            $mail->line('🏷️ Save $' . number_format($this->offer->discount_amount, 2) . ' on this product!');
        }

        $mail->line('Offer valid until: ' . $this->offer->end_at->format('d M Y, H:i'))
             ->action('View Offer', $productUrl)
             ->line('Thank you for shopping with Optique!');

        return $mail;
    }

    public function toDatabase($notifiable): array
    {
        return $this->payload();
    }

    public function toArray($notifiable): array
    {
        return $this->payload();
    }

    public function toBroadcast($notifiable): BroadcastMessage
    {
        return new BroadcastMessage($this->payload());
    }

    private function payload(): array
    {
        $discount = null;
        if ($this->offer->discount_percent) {
            $discount = $this->offer->discount_percent . '% OFF';
        } elseif ($this->offer->discount_amount) {
            $discount = '$' . number_format($this->offer->discount_amount, 2) . ' OFF';
        }

        return [
            'type'        => 'offer',
            'title'       => '🎉 New Offer: ' . $this->offer->title,
            'message'     => $this->offer->description ?? ($discount ? "Get {$discount} on this product!" : $this->offer->title),
            'discount'    => $discount,
            'offer_id'    => $this->offer->id,
            'product_id'  => $this->offer->product_id,
            'url'         => '/product/' . $this->offer->product_id,
        ];
    }
}
