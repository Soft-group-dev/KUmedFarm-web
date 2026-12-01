<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Pharmacy;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PharmacyApiController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $dutyOnly = $request->boolean('duty_only');

        $query = Pharmacy::query();
        if ($dutyOnly) {
            $query->where('is_duty_24_7', true);
        }

        if (Pharmacy::count() === 0) {
            $defaultPharmacies = [
                ['name' => 'KUmed Central Pharmacy 24/7', 'address' => 'Amir Temur shoh koʻchasi, 108', 'phone' => '+998 71 200 00 24', 'is_duty_24_7' => true, 'working_hours' => '24/7 Kechayu-kunduz', 'latitude' => 41.311158, 'longitude' => 69.279737],
                ['name' => 'Shifo Farm Dorixonasi', 'address' => 'Beruniy koʻchasi, 14-uy', 'phone' => '+998 71 245 11 22', 'is_duty_24_7' => false, 'working_hours' => '08:00 - 23:00', 'latitude' => 41.345612, 'longitude' => 69.208453],
                ['name' => 'Kardiomed Filiali', 'address' => 'Chilonzor 9-mavze, 2-uy', 'phone' => '+998 71 277 88 99', 'is_duty_24_7' => true, 'working_hours' => '24/7 Kechayu-kunduz', 'latitude' => 41.278912, 'longitude' => 69.204561],
                ['name' => 'Grand Pharm Yunusobod', 'address' => 'Yunusobod 12-mavze, 4-uy', 'phone' => '+998 71 223 44 55', 'is_duty_24_7' => false, 'working_hours' => '08:00 - 22:00', 'latitude' => 41.365412, 'longitude' => 69.289123],
            ];
            foreach ($defaultPharmacies as $ph) {
                Pharmacy::create($ph);
            }
        }

        $pharmacies = $query->get();

        return response()->json([
            'success' => true,
            'message' => 'Dorixonalar roʻyxati olindi.',
            'data' => $pharmacies,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Dorixonalar roʻyxati olindi.',
            'data' => $pharmacies,
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $pharmacy = Pharmacy::findOrFail($id);

        return response()->json([
            'success' => true,
            'message' => 'Dorixona maʼlumotlari olindi.',
            'data' => $pharmacy,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'address' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'is_duty_24_7' => ['nullable', 'boolean'],
            'latitude' => ['nullable', 'numeric'],
            'longitude' => ['nullable', 'numeric'],
            'working_hours' => ['nullable', 'string', 'max:100'],
        ]);

        $pharmacy = Pharmacy::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Dorixona muvaffaqiyatli qoʻshildi.',
            'data' => $pharmacy,
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $pharmacy = Pharmacy::findOrFail($id);

        $validated = $request->validate([
            'name' => ['nullable', 'string', 'max:255'],
            'address' => ['nullable', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'is_duty_24_7' => ['nullable', 'boolean'],
            'latitude' => ['nullable', 'numeric'],
            'longitude' => ['nullable', 'numeric'],
            'working_hours' => ['nullable', 'string', 'max:100'],
        ]);

        $pharmacy->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Dorixona maʼlumotlari yangilandi.',
            'data' => $pharmacy,
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $pharmacy = Pharmacy::findOrFail($id);
        $pharmacy->delete();

        return response()->json([
            'success' => true,
            'message' => 'Dorixona muvaffaqiyatli oʻchirildi.',
        ]);
    }
}
