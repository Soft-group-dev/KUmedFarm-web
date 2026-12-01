<?php

use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\DashboardApiController;
use App\Http\Controllers\Api\V1\MedicineApiController;
use App\Http\Controllers\Api\V1\NotificationApiController;
use App\Http\Controllers\Api\V1\OrderApiController;
use App\Http\Controllers\Api\V1\PharmacyApiController;
use App\Http\Controllers\Api\V1\RealtimeApiController;
use App\Http\Controllers\Api\V1\ScannerApiController;
use App\Http\Middleware\EnsureApiTokenIsValid;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes (v1)
|--------------------------------------------------------------------------
| Mobile Flutter App REST API & Web Client Real-Time API
| All endpoints are prefixed with /api/v1
*/

Route::prefix('v1')->group(function () {

    // Authentication Endpoints
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/register', [AuthController::class, 'register']);

    // Real-Time Synchronization Endpoints (Web & Mobile)
    Route::get('/realtime/status', [RealtimeApiController::class, 'status']);
    Route::get('/realtime/stream', [RealtimeApiController::class, 'stream']);
    Route::post('/realtime/broadcast', [RealtimeApiController::class, 'broadcast']);

    // Hybrid Catalog & Order CRUD Endpoints (Accessible to both Web & Mobile)
    Route::get('/medicines', [MedicineApiController::class, 'index']);
    Route::get('/medicines/{id}', [MedicineApiController::class, 'show']);
    Route::post('/medicines', [MedicineApiController::class, 'store']);
    Route::put('/medicines/{id}', [MedicineApiController::class, 'update']);
    Route::delete('/medicines/{id}', [MedicineApiController::class, 'destroy']);

    Route::get('/pharmacies', [PharmacyApiController::class, 'index']);
    Route::get('/pharmacies/{id}', [PharmacyApiController::class, 'show']);
    Route::post('/pharmacies', [PharmacyApiController::class, 'store']);
    Route::put('/pharmacies/{id}', [PharmacyApiController::class, 'update']);
    Route::delete('/pharmacies/{id}', [PharmacyApiController::class, 'destroy']);

    Route::get('/orders', [OrderApiController::class, 'index']);
    Route::post('/orders', [OrderApiController::class, 'store']);
    Route::put('/orders/{id}', [OrderApiController::class, 'update']);
    Route::patch('/orders/{id}', [OrderApiController::class, 'update']);
    Route::delete('/orders/{id}', [OrderApiController::class, 'destroy']);

    Route::post('/scanner/analyze', [ScannerApiController::class, 'analyze']);

    Route::get('/notifications', [NotificationApiController::class, 'index']);
    Route::post('/notifications/{id}/read', [NotificationApiController::class, 'markAsRead']);

    Route::get('/dashboard', [DashboardApiController::class, 'index']);

    // Protected Mobile & Admin Endpoints (Requires Bearer Token)
    Route::middleware(EnsureApiTokenIsValid::class)->group(function () {
        Route::get('/auth/user', [AuthController::class, 'user']);
        Route::post('/auth/logout', [AuthController::class, 'logout']);
    });
});
