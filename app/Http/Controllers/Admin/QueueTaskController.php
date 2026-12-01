<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Jobs\ExportPharmacyReportJob;
use App\Jobs\ProcessPrescriptionScanJob;
use App\Jobs\SendBroadcastPushNotificationJob;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class QueueTaskController extends Controller
{
    /**
     * Dispatch heavy export report to background queue.
     */
    public function exportReport(Request $request): JsonResponse
    {
        $type = $request->input('type', 'excel'); // excel, pdf
        $userId = $request->user()?->id ?? 1;

        ExportPharmacyReportJob::dispatch($userId, $type);

        return response()->json([
            'success' => true,
            'message' => ucfirst($type).' formatidagi ogʻir hisobot generatsiyasi Queue Worker fon jarayoniga muvaffaqiyatli topshirildi.',
            'queue' => 'default',
        ]);
    }

    /**
     * Dispatch broadcast push notification to background queue.
     */
    public function broadcastNotification(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string'],
            'message' => ['required', 'string'],
            'type' => ['nullable', 'string'],
        ]);

        SendBroadcastPushNotificationJob::dispatch(
            title: $validated['title'],
            message: $validated['message'],
            type: $validated['type'] ?? 'system'
        );

        return response()->json([
            'success' => true,
            'message' => 'Ommaviy push-bildirishnoma joʻnatish navbatga (Queue) qoʻyildi.',
        ]);
    }

    /**
     * Dispatch sample AI prescription scan to queue.
     */
    public function scanPrescription(Request $request): JsonResponse
    {
        $userId = $request->user()?->id ?? 1;

        ProcessPrescriptionScanJob::dispatch($userId, 'sample_prescription_raw_data');

        return response()->json([
            'success' => true,
            'message' => 'Retsept tasvirini AI bilan tahlil qilish ogʻir vazifasi fon navbatiga yuborildi.',
        ]);
    }
}
