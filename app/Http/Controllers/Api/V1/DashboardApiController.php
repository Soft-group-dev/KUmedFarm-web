<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Medicine;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardApiController extends Controller
{
    /**
     * Mobile dashboard data endpoint.
     */
    public function index(Request $request): JsonResponse
    {
        if (Medicine::count() === 0) {
            $defaultMedicines = [
                ['name' => 'Kardiomagnil', 'dose' => '75 mg · 100 dona', 'price' => 42000, 'stock' => 140, 'category' => 'Kardiologiya', 'barcode' => '4780001001', 'requires_prescription' => false],
                ['name' => 'Amoksiklav', 'dose' => '625 mg · 14 tabletka', 'price' => 68000, 'stock' => 24, 'category' => 'Antibiotik', 'barcode' => '4780001002', 'requires_prescription' => true],
                ['name' => 'Mezim Forte', 'dose' => '10 000 TB · 20 dona', 'price' => 31500, 'stock' => 220, 'category' => 'Oshqozon-ichak', 'barcode' => '4780001003', 'requires_prescription' => false],
                ['name' => 'Spasmalgon', 'dose' => '500 mg · 20 dona', 'price' => 29000, 'stock' => 95, 'category' => 'Ogʻriq qoldiruvchi', 'barcode' => '4780001004', 'requires_prescription' => false],
                ['name' => 'Nimesil', 'dose' => '100 mg · 30 paket', 'price' => 84000, 'stock' => 18, 'category' => 'Yalligʻlanishga qarshi', 'barcode' => '4780001005', 'requires_prescription' => false],
                ['name' => 'D3 Vitamini', 'dose' => '15 000 XB/ml · Tomchi', 'price' => 35000, 'stock' => 180, 'category' => 'Vitaminlar', 'barcode' => '4780001006', 'requires_prescription' => false],
                ['name' => 'Azitromitsin', 'dose' => '500 mg · 3 kapsula', 'price' => 48000, 'stock' => 32, 'category' => 'Antibiotik', 'barcode' => '4780001007', 'requires_prescription' => true],
            ];
            foreach ($defaultMedicines as $med) {
                Medicine::create($med);
            }
        }

        $medicines = Medicine::latest()->take(20)->get()->map(function ($item) {
            return [
                'id' => $item->id,
                'name' => $item->name,
                'dose' => $item->dose,
                'price' => number_format($item->price, 0, '', ' ')." so'm",
                'raw_price' => $item->price,
                'category' => $item->category,
                'stock' => $item->stock,
                'requires_prescription' => (bool) $item->requires_prescription,
            ];
        });

        $todayTasks = [
            [
                'id' => 1,
                'time' => '14:30',
                'title' => 'Shifo Farm dorixonasi',
                'sub' => 'Dori vositalarini qabul qilish va tekshirish',
                'completed' => true,
            ],
            [
                'id' => 2,
                'time' => '16:00',
                'title' => 'Kardiologiya markazi',
                'sub' => 'Yangi preparatlar boʻyicha taqdimot',
                'completed' => false,
            ],
            [
                'id' => 3,
                'time' => '18:15',
                'title' => 'Markaziy ombor (KUmed)',
                'sub' => 'Zaxira qoldiqlarini audit qilish',
                'completed' => false,
            ],
        ];

        $ordersCount = Order::count();
        $totalSales = Order::where('status', '!=', 'cancelled')->sum('total_amount');
        if ($totalSales === 0) {
            $totalSales = 16220000;
        }

        $kpis = [
            'plan_percentage' => 74,
            'today_visits' => '6 / 8',
            'orders_count' => $ordersCount ?: 4,
            'total_sales' => number_format($totalSales, 0, '', ' ')." so'm",
        ];

        return response()->json([
            'success' => true,
            'message' => 'Dashboard maʼlumotlari muvaffaqiyatli yuklandi.',
            'data' => [
                'kpis' => $kpis,
                'today_tasks' => $todayTasks,
                'medicines' => $medicines,
                'server_time' => now()->toIso8601String(),
            ],
        ]);
    }
}
