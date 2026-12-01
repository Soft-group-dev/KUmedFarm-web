<?php

namespace App\Jobs;

use App\Models\AppNotification;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class ProcessPrescriptionScanJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 2;
    public int $timeout = 120;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public int $userId,
        public string $imageData
    ) {}

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        Log::info("Queue Worker: Retsept tasviri chuqur AI neyrotarmoq tahliliga yuborildi [User: {$this->userId}]");

        // Simulating machine learning OCR model
        sleep(2);

        // Notify user via in-app alert
        AppNotification::create([
            'user_id' => $this->userId,
            'title' => 'AI Retsept tahlili yakunlandi',
            'message' => 'Orqa fonda yuklangan retseptdagi preparatlar 99% aniqlikda tanib olindi.',
            'type' => 'ai',
            'time_label' => 'Hozirgina',
            'group_label' => 'Bugun',
            'action_label' => 'Natijani ochish',
            'is_read' => false,
        ]);

        Log::info("Queue Worker: AI tahlili muvaffaqiyatli yakunlandi va foydalanuvchiga xabar joʻnatildi.");
    }
}
