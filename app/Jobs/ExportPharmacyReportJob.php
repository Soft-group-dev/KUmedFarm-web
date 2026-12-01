<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class ExportPharmacyReportJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * The number of times the job may be attempted.
     */
    public int $tries = 3;

    /**
     * The number of seconds the job can run before timing out.
     */
    public int $timeout = 300;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public int $userId,
        public string $reportType = 'excel', // 'excel' or 'pdf'
        public ?string $dateRange = null
    ) {}

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        Log::info("Queue Worker: Katta hajmdagi hisobot eksporti boshlandi [Foydalanuvchi: {$this->userId}, Turi: {$this->reportType}]");

        // Simulating heavy generation logic (thousands of rows calculation)
        // In real execution, uses Maatwebsite Excel or DomPDF / Snappy and stores to storage/app/exports
        sleep(2);

        $fileName = "kumed_report_{$this->reportType}_".now()->format('Y_m_d_His').'.'.$this->reportType;

        Log::info("Queue Worker: Hisobot tayyorlandi: {$fileName}");

        // Optionally send a notification that the file is ready for download
    }
}
