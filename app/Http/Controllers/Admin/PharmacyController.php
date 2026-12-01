<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Pharmacy;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class PharmacyController extends Controller
{
    /**
     * Store new pharmacy.
     */
    public function store(Request $request): RedirectResponse|JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'address' => ['required', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'working_hours' => ['nullable', 'string', 'max:100'],
            'is_duty_24_7' => ['nullable', 'boolean'],
        ]);

        $pharmacy = Pharmacy::create([
            'name' => $validated['name'],
            'address' => $validated['address'],
            'phone' => $validated['phone'] ?? '+998 71 200 00 24',
            'working_hours' => $validated['working_hours'] ?? '08:00 - 22:00',
            'is_duty_24_7' => $request->boolean('is_duty_24_7'),
        ]);

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json(['success' => true, 'data' => $pharmacy]);
        }

        return back();
    }

    /**
     * Update pharmacy.
     */
    public function update(Request $request, int $id): RedirectResponse|JsonResponse
    {
        $pharmacy = Pharmacy::findOrFail($id);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'address' => ['required', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'working_hours' => ['nullable', 'string', 'max:100'],
            'is_duty_24_7' => ['nullable', 'boolean'],
        ]);

        $pharmacy->update([
            'name' => $validated['name'],
            'address' => $validated['address'],
            'phone' => $validated['phone'] ?? $pharmacy->phone,
            'working_hours' => $validated['working_hours'] ?? $pharmacy->working_hours,
            'is_duty_24_7' => $request->boolean('is_duty_24_7'),
        ]);

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json(['success' => true, 'data' => $pharmacy]);
        }

        return back();
    }

    /**
     * Delete pharmacy.
     */
    public function destroy(Request $request, int $id): RedirectResponse|JsonResponse
    {
        $pharmacy = Pharmacy::findOrFail($id);
        $pharmacy->delete();

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json(['success' => true]);
        }

        return back();
    }
}
