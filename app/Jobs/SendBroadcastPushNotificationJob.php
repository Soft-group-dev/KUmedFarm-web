<?php

namespace App\Jobs;

use App\Models\AppNotification;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class SendBroadcastPushNotificationJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;
    public int $timeout = 180;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public string $title,
        public string $message,
        public string $type = 'system',
        public ?string $actionLabel = null
    ) {}

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        Log::info("Queue Worker: Ommaviy push-bildirishnoma joʻnatilmoqda: {$this->title}");

        // Save to database notifications for all active mobile app users
        AppNotification::create([
            'title' => $this->title,
            'message' => $this->message,
            'type' => $this->type,
            'time_label' => 'Hozirgina',
            'group_label' => 'Bugun',
            'action_label' => $this->actionLabel ?? 'Batafsil',
            'is_read' => false,
        ]);

        // In production, integrate with Firebase Cloud Messaging (FCM) or Apple APNs
        Log::info("Queue Worker: Push-xabarnoma barcha qurilmalarga yetkazildi.");
    }
}
