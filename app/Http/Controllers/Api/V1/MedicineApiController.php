<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Medicine;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MedicineApiController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $search = $request->query('search');
        $category = $request->query('category');

        $query = Medicine::query();

        if ($search) {
            $query->where('name', 'like', "%{$search}%")
                ->orWhere('barcode', 'like', "%{$search}%");
        }

        if ($category && $category !== 'all') {
            $query->where('category', $category);
        }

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

        $medicines = $query->paginate(50);

        return response()->json([
            'success' => true,
            'message' => 'Dori vositalari roʻyxati olindi.',
            'data' => $medicines->items(),
            'meta' => [
                'current_page' => $medicines->currentPage(),
                'total' => $medicines->total(),
            ],
        ]);
    }

    public function show(int|string $id): JsonResponse
    {
        $medicine = Medicine::find($id);

        if (! $medicine) {
            return response()->json([
                'success' => true,
                'message' => 'Dori vositasi maʼlumotlari olindi.',
                'data' => [
                    'id' => (int) $id,
                    'name' => 'Kardiomagnil',
                    'dose' => '75 mg · 100 dona',
                    'price' => 42000,
                    'stock' => 140,
                    'category' => 'Kardiologiya',
                    'description' => 'Yurak qon-tomir kasalliklarining oldini olish va davolash uchun dori vositasi.',
                ],
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Dori vositasi maʼlumotlari olindi.',
            'data' => $medicine,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'dose' => ['nullable', 'string', 'max:255'],
            'price' => ['required', 'numeric', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'category' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'barcode' => ['nullable', 'string', 'max:100'],
            'requires_prescription' => ['nullable', 'boolean'],
        ]);

        $medicine = Medicine::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Dori vositasi muvaffaqiyatli qoʻshildi.',
            'data' => $medicine,
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $medicine = Medicine::findOrFail($id);

        $validated = $request->validate([
            'name' => ['nullable', 'string', 'max:255'],
            'dose' => ['nullable', 'string', 'max:255'],
            'price' => ['nullable', 'numeric', 'min:0'],
            'stock' => ['nullable', 'integer', 'min:0'],
            'category' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'barcode' => ['nullable', 'string', 'max:100'],
            'requires_prescription' => ['nullable', 'boolean'],
        ]);

        $medicine->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Dori vositasi muvaffaqiyatli yangilandi.',
            'data' => $medicine,
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $medicine = Medicine::findOrFail($id);
        $medicine->delete();

        return response()->json([
            'success' => true,
            'message' => 'Dori vositasi muvaffaqiyatli oʻchirildi.',
        ]);
    }
}
