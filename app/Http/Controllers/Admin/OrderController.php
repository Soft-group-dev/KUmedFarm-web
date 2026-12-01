<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AppNotification;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    /**
     * Store new order from admin.
     */
    public function store(Request $request): RedirectResponse|JsonResponse
    {
        $validated = $request->validate([
            'pharmacy_name' => ['required', 'string', 'max:255'],
            'total_amount' => ['required', 'numeric', 'min:0'],
            'status' => ['nullable', 'string', 'in:pending,processing,delivered,cancelled'],
            'notes' => ['nullable', 'string'],
        ]);

        $order = Order::create([
            'user_id' => $request->user()?->id,
            'pharmacy_name' => $validated['pharmacy_name'],
            'total_amount' => $validated['total_amount'],
            'status' => $validated['status'] ?? 'pending',
            'items' => [['name' => 'Dori vositalari paketi', 'qty' => 1, 'price' => (float) $validated['total_amount']]],
            'notes' => $validated['notes'] ?? 'Admin panel orqali kiritildi',
        ]);

        $orderCode = '#UM-'.str_pad($order->id, 5, '0', STR_PAD_LEFT);
        AppNotification::create([
            'user_id' => $request->user()?->id,
            'title' => "Yangi buyurtma {$orderCode}",
            'message' => "{$order->pharmacy_name} uchun buyurtma qabul qilindi. Summa: ".number_format($order->total_amount, 0, '', ' ').' soʻm.',
            'type' => 'system',
            'time_label' => 'Hozirgina',
            'group_label' => 'Bugun',
            'action_label' => 'Koʻrish',
            'is_read' => false,
        ]);

        if ($request->wantsJson() || $request->ajax()) {
            return response()->json(['success' => true, 'data' => $order]);
        }

        return back();
    }

    /**
     * Update order details.
     */
    public function update(Request $request, int $id): RedirectResponse|JsonResponse
    {
        $order = Order::findOrFail($id);

        $validated = $request->validate([
            'pharmacy_name' => ['required', 'string', 'max:255'],
            'total_amount' => ['required', 'numeric', 'min:0'],
            'status' => ['nullable', 'string', 'in:pending,processing,delivered,cancelled'],
            'notes' => ['nullable', 'string'],
        ]);

        $order->update([
            'pharmacy_name' => $validated['pharmacy_name'],
            'total_amount' => $validated['total_amount'],
            'status' => $validated['status'] ?? $order->status,
            'notes' => $validated['notes'] ?? $order->notes,
        ]);

        if ($request->wantsJson() || $request->ajax()) {
            return response()->json(['success' => true, 'data' => $order]);
        }

        return back();
    }

    /**
     * Update order status.
     */
    public function updateStatus(Request $request, int $id): RedirectResponse|JsonResponse
    {
        $order = Order::findOrFail($id);

        $validated = $request->validate([
            'status' => ['required', 'string', 'in:pending,processing,delivered,cancelled'],
        ]);

        $order->update(['status' => $validated['status']]);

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

        if ($request->wantsJson() || $request->ajax()) {
            return response()->json(['success' => true, 'data' => $order]);
        }

        return back();
    }

    /**
     * Delete order.
     */
    public function destroy(Request $request, int $id): RedirectResponse|JsonResponse
    {
        $order = Order::findOrFail($id);
        $order->delete();

        if ($request->wantsJson() || $request->ajax()) {
            return response()->json(['success' => true]);
        }

        return back();
    }
}
