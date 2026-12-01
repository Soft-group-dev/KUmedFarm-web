<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CrmClient;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class CrmController extends Controller
{
    /**
     * Store new CRM partner.
     */
    public function store(Request $request): RedirectResponse|JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'director' => ['nullable', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'city' => ['nullable', 'string', 'max:255'],
            'balance' => ['nullable', 'string', 'max:100'],
            'tier' => ['nullable', 'string', 'max:100'],
            'assigned_agent' => ['nullable', 'string', 'max:255'],
        ]);

        $client = CrmClient::create([
            'name' => $validated['name'],
            'director' => $validated['director'] ?? 'Mudir tayinlanmagan',
            'phone' => $validated['phone'] ?? '+998 71 200 00 24',
            'city' => $validated['city'] ?? 'Toshkent shahri',
            'balance' => $validated['balance'] ?? '0 soʻm',
            'tier' => $validated['tier'] ?? 'Gold Partner',
            'last_visit' => 'Hozirgina',
            'assigned_agent' => $validated['assigned_agent'] ?? 'Azimjonov M. (Tibbiy vakil)',
        ]);

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json(['success' => true, 'data' => $client]);
        }

        return back();
    }

    /**
     * Update existing CRM partner.
     */
    public function update(Request $request, int $id): RedirectResponse|JsonResponse
    {
        $client = CrmClient::findOrFail($id);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'director' => ['nullable', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'city' => ['nullable', 'string', 'max:255'],
            'balance' => ['nullable', 'string', 'max:100'],
            'tier' => ['nullable', 'string', 'max:100'],
            'assigned_agent' => ['nullable', 'string', 'max:255'],
        ]);

        $client->update([
            'name' => $validated['name'],
            'director' => $validated['director'] ?? $client->director,
            'phone' => $validated['phone'] ?? $client->phone,
            'city' => $validated['city'] ?? $client->city,
            'balance' => $validated['balance'] ?? $client->balance,
            'tier' => $validated['tier'] ?? $client->tier,
            'assigned_agent' => $validated['assigned_agent'] ?? $client->assigned_agent,
        ]);

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json(['success' => true, 'data' => $client]);
        }

        return back();
    }

    /**
     * Delete CRM partner.
     */
    public function destroy(Request $request, int $id): RedirectResponse|JsonResponse
    {
        $client = CrmClient::findOrFail($id);
        $client->delete();

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json(['success' => true]);
        }

        return back();
    }
}
