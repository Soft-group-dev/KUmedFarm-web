<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\AppNotification;
use App\Models\Medicine;
use App\Models\Order;
use App\Models\Pharmacy;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

class RealtimeApiController extends Controller
{
    /**
     * Get real-time synchronization state for Web and Mobile.
     */
    public function status(Request $request): JsonResponse
    {
        $sinceId = $request->query('since_id');

        $latestOrder = Order::latest()->first();
        $totalOrdersCount = Order::count();
        $totalMedicinesCount = Medicine::count();
        $totalPharmaciesCount = Pharmacy::count();

        $notificationsQuery = AppNotification::latest();
        if ($sinceId) {
            $notificationsQuery->where('id', '>', (int) $sinceId);
        }
        $recentNotifications = $notificationsQuery->take(10)->get();
        $unreadCount = AppNotification::where('is_read', false)->count();

        $recentOrders = Order::latest()->take(8)->get()->map(function ($order) {
            return [
                'id' => '#UM-'.str_pad($order->id, 5, '0', STR_PAD_LEFT),
                'raw_id' => $order->id,
                'pharmacy_name' => $order->pharmacy_name,
                'total_amount' => $order->total_amount,
                'formatted_total' => number_format($order->total_amount, 0, '', ' ').' soʻm',
                'status' => $order->status,
                'items_count' => is_array($order->items) ? count($order->items) : 1,
                'created_at' => $order->created_at?->diffForHumans() ?? 'Hozirgina',
            ];
        });

        return response()->json([
            'success' => true,
            'server_time' => now()->toISOString(),
            'counts' => [
                'orders' => $totalOrdersCount,
                'medicines' => $totalMedicinesCount,
                'pharmacies' => $totalPharmaciesCount,
                'unread_notifications' => $unreadCount,
            ],
            'latest_order' => $latestOrder ? [
                'id' => '#UM-'.str_pad($latestOrder->id, 5, '0', STR_PAD_LEFT),
                'raw_id' => $latestOrder->id,
                'pharmacy_name' => $latestOrder->pharmacy_name,
                'total_amount' => $latestOrder->total_amount,
                'status' => $latestOrder->status,
                'created_at' => $latestOrder->created_at?->diffForHumans() ?? 'Hozirgina',
            ] : null,
            'recent_orders' => $recentOrders,
            'recent_notifications' => $recentNotifications,
        ]);
    }

    /**
     * Broadcast an alert or event across Web and Mobile.
     */
    public function broadcast(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'message' => ['required', 'string'],
            'type' => ['nullable', 'string', 'in:system,ai,visit,alert'],
            'action_label' => ['nullable', 'string'],
        ]);

        $notification = AppNotification::create([
            'user_id' => $request->user()?->id,
            'title' => $validated['title'],
            'message' => $validated['message'],
            'type' => $validated['type'] ?? 'system',
            'time_label' => 'Hozirgina',
            'group_label' => 'Bugun',
            'action_label' => $validated['action_label'] ?? 'Ochish',
            'is_read' => false,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Xabarnoma muvaffaqiyatli tarqatildi.',
            'data' => $notification,
        ], 201);
    }

    /**
     * Server-Sent Events (SSE) stream for instant real-time push.
     */
    public function stream(Request $request): StreamedResponse
    {
        return response()->stream(function () {
            $latestCheckedId = 0;
            $start = time();

            while (time() - $start < 25) { // Stream up to 25 seconds per request
                $newNotifications = AppNotification::where('id', '>', $latestCheckedId)
                    ->latest()
                    ->take(5)
                    ->get();

                if ($newNotifications->isNotEmpty()) {
                    $latestCheckedId = $newNotifications->first()->id;
                    echo 'data: '.json_encode([
                        'event' => 'notification',
                        'data' => $newNotifications,
                        'timestamp' => time(),
                    ])."\n\n";
                    if (ob_get_level() > 0) {
                        ob_flush();
                    }
                    flush();
                }

                usleep(800000); // 0.8s
            }
        }, 200, [
            'Content-Type' => 'text/event-stream',
            'Cache-Control' => 'no-cache',
            'X-Accel-Buffering' => 'no',
            'Connection' => 'keep-alive',
        ]);
    }
}
