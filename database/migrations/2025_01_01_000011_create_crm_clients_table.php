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
        if (! Schema::hasTable('crm_clients')) {
            Schema::create('crm_clients', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('director')->nullable();
                $table->string('phone')->nullable();
                $table->string('city')->default('Toshkent shahri');
                $table->string('balance')->default('10 000 000 soʻm');
                $table->string('tier')->default('Gold Partner');
                $table->string('last_visit')->default('Bugun');
                $table->string('assigned_agent')->default('Azimjonov M. (Tibbiy vakil)');
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('crm_clients');
    }
};
