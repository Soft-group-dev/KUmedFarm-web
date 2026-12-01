<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Medicine;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class MedicineController extends Controller
{
    /**
     * Store new medicine.
     */
    public function store(Request $request): RedirectResponse|JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'dose' => ['nullable', 'string', 'max:255'],
            'price' => ['required', 'numeric', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'category' => ['required', 'string', 'max:255'],
            'barcode' => ['nullable', 'string', 'max:255'],
            'requires_prescription' => ['nullable', 'boolean'],
        ]);

        $medicine = Medicine::create([
            'name' => $validated['name'],
            'dose' => $validated['dose'] ?? 'Standart',
            'price' => $validated['price'],
            'stock' => $validated['stock'],
            'category' => $validated['category'],
            'barcode' => $validated['barcode'] ?? rand(1000000000, 9999999999),
            'requires_prescription' => $request->boolean('requires_prescription'),
        ]);

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json(['success' => true, 'data' => $medicine]);
        }

        return back();
    }

    /**
     * Update existing medicine.
     */
    public function update(Request $request, int $id): RedirectResponse|JsonResponse
    {
        $medicine = Medicine::findOrFail($id);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'dose' => ['nullable', 'string', 'max:255'],
            'price' => ['required', 'numeric', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'category' => ['required', 'string', 'max:255'],
            'barcode' => ['nullable', 'string', 'max:255'],
            'requires_prescription' => ['nullable', 'boolean'],
        ]);

        $medicine->update([
            'name' => $validated['name'],
            'dose' => $validated['dose'] ?? $medicine->dose,
            'price' => $validated['price'],
            'stock' => $validated['stock'],
            'category' => $validated['category'],
            'barcode' => $validated['barcode'] ?? $medicine->barcode,
            'requires_prescription' => $request->boolean('requires_prescription'),
        ]);

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json(['success' => true, 'data' => $medicine]);
        }

        return back();
    }

    /**
     * Delete medicine.
     */
    public function destroy(Request $request, int $id): RedirectResponse|JsonResponse
    {
        $medicine = Medicine::findOrFail($id);
        $medicine->delete();

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json(['success' => true]);
        }

        return back();
    }
}
