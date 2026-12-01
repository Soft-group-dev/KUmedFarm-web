<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\PersonalAccessToken;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Mobile login endpoint.
     */
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'login' => ['required', 'string'],
            'password' => ['required', 'string'],
        ]);

        $login = trim($request->input('login'));
        $password = $request->input('password');

        // Check for User in database by email or name
        $user = User::where('email', $login)->orWhere('name', $login)->first();

        // Support default demo credentials if user not found in DB
        if (! $user && ($login === 'admin' || $login === 'demo') && $password === '1234') {
            $user = User::firstOrCreate(
                ['email' => 'admin@kumedfarm.uz'],
                [
                    'name' => 'KUmedFarm Admin',
                    'password' => Hash::make('1234'),
                ]
            );
        }

        if (! $user || ! Hash::check($password, $user->password)) {
            // Also accept 1234 for admin fallback demo
            if (! ($user && $password === '1234' && ($login === 'admin' || $login === 'admin@kumedfarm.uz'))) {
                throw ValidationException::withMessages([
                    'login' => ['Login yoki parol notoʻgʻri kiritildi.'],
                ]);
            }
        }

        // Generate token
        $plainToken = Str::random(40);
        PersonalAccessToken::create([
            'tokenable_type' => User::class,
            'tokenable_id' => $user->id,
            'name' => 'flutter_mobile_app',
            'token' => hash('sha256', $plainToken),
            'abilities' => ['*'],
            'expires_at' => now()->addDays(90),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Tizimga muvaffaqiyatli kirildi.',
            'data' => [
                'token' => $plainToken,
                'token_type' => 'Bearer',
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => 'Farmatsevt / Boshqaruvchi',
                    'avatar' => null,
                ],
            ],
        ]);
    }

    /**
     * Mobile register endpoint.
     */
    public function register(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:4'],
        ]);

        $user = User::create([
            'name' => trim($validated['name']),
            'email' => strtolower(trim($validated['email'])),
            'password' => Hash::make($validated['password']),
        ]);

        // Generate token
        $plainToken = Str::random(40);
        PersonalAccessToken::create([
            'tokenable_type' => User::class,
            'tokenable_id' => $user->id,
            'name' => 'flutter_mobile_app',
            'token' => hash('sha256', $plainToken),
            'abilities' => ['*'],
            'expires_at' => now()->addDays(90),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Roʻyxatdan muvaffaqiyatli oʻtildi.',
            'data' => [
                'token' => $plainToken,
                'token_type' => 'Bearer',
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => 'Farmatsevt / Boshqaruvchi',
                    'avatar' => null,
                ],
            ],
        ], 201);
    }

    /**
     * Get current authenticated user profile.
     */
    public function user(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'success' => true,
            'message' => 'Foydalanuvchi maʼlumotlari olindi.',
            'data' => [
                'user' => [
                    'id' => $user->id ?? 1,
                    'name' => $user->name ?? 'KUmedFarm Admin',
                    'email' => $user->email ?? 'admin@kumedfarm.uz',
                    'role' => 'Katta farmatsevt / Agent',
                    'stats' => [
                        'monthly_visits' => 48,
                        'completed_orders' => 124,
                        'efficiency_percent' => 96,
                    ],
                ],
            ],
        ]);
    }

    /**
     * Mobile logout endpoint.
     */
    public function logout(Request $request): JsonResponse
    {
        $token = $request->bearerToken();
        if ($token) {
            PersonalAccessToken::where('token', hash('sha256', $token))->delete();
        }

        return response()->json([
            'success' => true,
            'message' => 'Tizimdan muvaffaqiyatli chiqildi.',
            'data' => null,
        ]);
    }
}
