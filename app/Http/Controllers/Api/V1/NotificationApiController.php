<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\AppNotification;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NotificationApiController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $type = $request->query('type'); // all, system, ai, visit, alert

        $query = AppNotification::query();
        if ($type && $type !== 'all') {
            $query->where('type', $type);
        }

        if (AppNotification::count() === 0) {
            $defaultNotifications = [
                [
                    'title' => 'Yangi kunlik reja tayyor',
                    'message' => 'Bugun 8 ta dorixonaga tashrif buyurishingiz rejalashtirildi.',
                    'time' => '5 daqiqa oldin',
                    'group' => 'Bugun',
                    'type' => 'system',
                    'is_read' => false,
                    'action_label' => 'Rejani koʻrish',
                ],
                [
                    'title' => 'AI tahlili yakunlandi',
                    'message' => 'Retseptdagi 4 ta dori vositasi 98% aniqlik bilan muvaffaqiyatli aniqlandi.',
                    'time' => '25 daqiqa oldin',
                    'group' => 'Bugun',
                    'type' => 'ai',
                    'is_read' => false,
                    'action_label' => 'Natijani ochish',
                ],
                [
                    'title' => 'Rejali tashrif eslatmasi',
                    'message' => 'Kardiologiya markazi dorixonasiga soat 16:00 da uchrashuv belgilangan.',
                    'time' => '1 soat oldin',
                    'group' => 'Bugun',
                    'type' => 'visit',
                    'is_read' => true,
                    'action_label' => 'Marshrutni koʻrish',
                ],
                [
                    'title' => 'Kritik qoldiq ogohlantirishi',
                    'message' => 'Omborda Kardiomagnil 75mg qoldigʻi minimal meʼyordan kamayib ketdi.',
                    'time' => 'Kecha, 18:40',
                    'group' => 'Kecha',
                    'type' => 'alert',
                    'is_read' => true,
                    'action_label' => 'Buyurtma berish',
                ],
            ];
            foreach ($defaultNotifications as $item) {
                AppNotification::create($item);
            }
        }

        $notifications = $query->latest()->get();

        return response()->json([
            'success' => true,
            'message' => 'Bildirishnomalar roʻyxati olindi.',
            'data' => $notifications,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Bildirishnomalar roʻyxati olindi.',
            'data' => $notifications,
        ]);
    }

    public function markAsRead(int|string $id): JsonResponse
    {
        $notification = AppNotification::find($id);
        if ($notification) {
            $notification->update(['is_read' => true]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Bildirishnoma oʻqilgan deb belgilandi.',
            'data' => null,
        ]);
    }
}
