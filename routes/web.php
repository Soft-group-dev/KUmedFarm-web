<?php

use Illuminate\Support\Facades\Route;

Route::get('/', [\App\Http\Controllers\WelcomeController::class, 'index'])->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', [\App\Http\Controllers\Admin\DashboardController::class, 'index'])->name('dashboard');

    // Medicine CRUD
    Route::post('admin/medicines', [\App\Http\Controllers\Admin\MedicineController::class, 'store'])->name('admin.medicines.store');
    Route::put('admin/medicines/{id}', [\App\Http\Controllers\Admin\MedicineController::class, 'update'])->name('admin.medicines.update');
    Route::delete('admin/medicines/{id}', [\App\Http\Controllers\Admin\MedicineController::class, 'destroy'])->name('admin.medicines.destroy');

    // Order CRUD
    Route::post('admin/orders', [\App\Http\Controllers\Admin\OrderController::class, 'store'])->name('admin.orders.store');
    Route::put('admin/orders/{id}', [\App\Http\Controllers\Admin\OrderController::class, 'update'])->name('admin.orders.update');
    Route::put('admin/orders/{id}/status', [\App\Http\Controllers\Admin\OrderController::class, 'updateStatus'])->name('admin.orders.status');
    Route::delete('admin/orders/{id}', [\App\Http\Controllers\Admin\OrderController::class, 'destroy'])->name('admin.orders.destroy');

    // Pharmacy CRUD
    Route::post('admin/pharmacies', [\App\Http\Controllers\Admin\PharmacyController::class, 'store'])->name('admin.pharmacies.store');
    Route::put('admin/pharmacies/{id}', [\App\Http\Controllers\Admin\PharmacyController::class, 'update'])->name('admin.pharmacies.update');
    Route::delete('admin/pharmacies/{id}', [\App\Http\Controllers\Admin\PharmacyController::class, 'destroy'])->name('admin.pharmacies.destroy');

    // CRM Partner CRUD
    Route::post('admin/crm', [\App\Http\Controllers\Admin\CrmController::class, 'store'])->name('admin.crm.store');
    Route::put('admin/crm/{id}', [\App\Http\Controllers\Admin\CrmController::class, 'update'])->name('admin.crm.update');
    Route::delete('admin/crm/{id}', [\App\Http\Controllers\Admin\CrmController::class, 'destroy'])->name('admin.crm.destroy');

    // Heavy background jobs triggered from admin panel
    Route::post('admin/queue/export', [\App\Http\Controllers\Admin\QueueTaskController::class, 'exportReport'])->name('admin.queue.export');
    Route::post('admin/queue/push', [\App\Http\Controllers\Admin\QueueTaskController::class, 'broadcastNotification'])->name('admin.queue.push');
    Route::post('admin/queue/scan', [\App\Http\Controllers\Admin\QueueTaskController::class, 'scanPrescription'])->name('admin.queue.scan');
});

require __DIR__.'/settings.php';
