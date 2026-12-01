<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Medicines table
        if (! Schema::hasTable('medicines')) {
            Schema::create('medicines', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('dose')->nullable();
                $table->decimal('price', 12, 2)->default(0);
                $table->integer('stock')->default(0);
                $table->string('category')->default('Umumiy');
                $table->text('description')->nullable();
                $table->string('barcode')->nullable()->unique();
                $table->boolean('requires_prescription')->default(false);
                $table->timestamps();
            });
        }

        // Pharmacies table
        if (! Schema::hasTable('pharmacies')) {
            Schema::create('pharmacies', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('address');
                $table->string('phone')->nullable();
                $table->boolean('is_duty_24_7')->default(false);
                $table->decimal('latitude', 10, 7)->nullable();
                $table->decimal('longitude', 10, 7)->nullable();
                $table->string('working_hours')->default('08:00 - 22:00');
                $table->timestamps();
            });
        }

        // Orders table
        if (! Schema::hasTable('orders')) {
            Schema::create('orders', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
                $table->string('pharmacy_name')->nullable();
                $table->decimal('total_amount', 12, 2)->default(0);
                $table->string('status')->default('pending'); // pending, processing, delivered, cancelled
                $table->json('items')->nullable();
                $table->text('notes')->nullable();
                $table->timestamps();
            });
        }

        // App Notifications table
        if (! Schema::hasTable('app_notifications')) {
            Schema::create('app_notifications', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
                $table->string('title');
                $table->text('message');
                $table->string('type')->default('system'); // system, ai, visit, alert
                $table->string('time_label')->nullable();
                $table->string('group_label')->default('Bugun');
                $table->string('action_label')->nullable();
                $table->boolean('is_read')->default(false);
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('app_notifications');
        Schema::dropIfExists('orders');
        Schema::dropIfExists('pharmacies');
        Schema::dropIfExists('medicines');
    }
};
