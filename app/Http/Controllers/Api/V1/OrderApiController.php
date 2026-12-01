<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\AppNotification;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OrderApiController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        if (Order::count() === 0) {
            $defaultOrders = [
                [
                    'pharmacy_name' => 'Shifo Farm Dorixonasi',
                    'total_amount' => 5040000,
                    'status' => 'delivered',
                    'items' => [['name' => 'Kardiomagnil 75mg', 'qty' => 120, 'price' => 42000]],
                    'notes' => 'Mobil ilova orqali rasmiylashtirildi. Toʻlov naqd.',
                ],
                [
                    'pharmacy_name' => 'Kardiomed Filiali',
                    'total_amount' => 3060000,
                    'status' => 'processing',
                    'items' => [['name' => 'Amoksiklav 625mg', 'qty' => 45, 'price' => 68000]],
                    'notes' => 'Retsept tekshirildi. Navbatda yetkazilmoqda.',
                ],
                [
                    'pharmacy_name' => 'KUmed Central Pharmacy 24/7',
                    'total_amount' => 6720000,
                    'status' => 'processing',
                    'items' => [['name' => 'Nimesil 100mg', 'qty' => 80, 'price' => 84000]],
                    'notes' => 'Shoshilinch zaxira toʻldirish.',
                ],
                [
                    'pharmacy_name' => 'Grand Pharm Yunusobod',
                    'total_amount' => 1400000,
                    'status' => 'delivered',
                    'items' => [['name' => 'D3 Vitamini tomchi', 'qty' => 40, 'price' => 35000]],
                    'notes' => 'Muvaffaqiyatli topshirildi.',
                ],
            ];
            foreach ($defaultOrders as $ord) {
                Order::create($ord);
            }
        }

        $status = $request->query('status');
        $query = Order::latest();

        if ($status && $status !== 'all') {
            $query->where('status', $status);
        }

        $orders = $query->paginate(50);

        return response()->json([
            'success' => true,
            'message' => 'Buyurtmalar roʻyxati olindi.',
            'data' => $orders->items(),
            'meta' => [
                'current_page' => $orders->currentPage(),
                'total' => $orders->total(),
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'pharmacy_name' => ['required', 'string'],
            'total_amount' => ['required', 'numeric', 'min:0'],
            'items' => ['required', 'array'],
            'notes' => ['nullable', 'string'],
            'customer_name' => ['nullable', 'string'],
        ]);

        $order = Order::create([
            'user_id' => $request->user()?->id,
            'pharmacy_name' => $validated['pharmacy_name'],
            'total_amount' => $validated['total_amount'],
            'status' => 'processing',
            'items' => $validated['items'],
            'notes' => $validated['notes'] ?? null,
        ]);

        // Auto-broadcast real-time notification to Web and Mobile
        $orderCode = '#UM-'.str_pad($order->id, 5, '0', STR_PAD_LEFT);
        $amountFormatted = number_format($order->total_amount, 0, '', ' ').' soʻm';

        AppNotification::create([
            'user_id' => $request->user()?->id,
            'title' => "Yangi buyurtma {$orderCode}",
            'message' => "{$order->pharmacy_name} uchun {$amountFormatted} miqdorida buyurtma qabul qilindi.",
            'type' => 'system',
            'time_label' => 'Hozirgina',
            'group_label' => 'Bugun',
            'action_label' => 'Buyurtmani koʻrish',
            'is_read' => false,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Buyurtma muvaffaqiyatli qabul qilindi va navbatga joylashtirildi.',
            'data' => $order,
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $order = Order::findOrFail($id);

        $validated = $request->validate([
            'status' => ['nullable', 'string', 'in:pending,processing,delivered,cancelled'],
            'notes' => ['nullable', 'string'],
        ]);

        $oldStatus = $order->status;
        $order->update($validated);

        if (isset($validated['status']) && $validated['status'] !== $oldStatus) {
            $statusLabels = [
                'pending' => 'Kutilmoqda',
                'processing' => 'Jarayonda',
                'delivered' => 'Yetkazildi',
                'cancelled' => 'Bekor qilindi',
            ];
            $statusText = $statusLabels[$validated['status']] ?? $validated['status'];
            $orderCode = '#UM-'.str_pad($order->id, 5, '0', STR_PAD_LEFT);

            AppNotification::create([
                'user_id' => $order->user_id,
                'title' => "{$orderCode} holati yangilandi",
                'message' => "Buyurtmangiz holati: {$statusText}",
                'type' => 'system',
                'time_label' => 'Hozirgina',
                'group_label' => 'Bugun',
                'action_label' => 'Kuzatish',
                'is_read' => false,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Buyurtma holati yangilandi.',
            'data' => $order,
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $order = Order::findOrFail($id);
        $order->delete();

        return response()->json([
            'success' => true,
            'message' => 'Buyurtma muvaffaqiyatli oʻchirildi.',
        ]);
    }
}
