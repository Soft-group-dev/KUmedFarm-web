<?php

namespace App\Http\Controllers;

use App\Models\AppNotification;
use App\Models\Medicine;
use App\Models\Order;
use App\Models\Pharmacy;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class WelcomeController extends Controller
{
    public function index(Request $request): Response
    {
        $medicines = Schema::hasTable('medicines') ? Medicine::all() : collect([]);
        $pharmacies = Schema::hasTable('pharmacies') ? Pharmacy::all() : collect([]);
        $orders = Schema::hasTable('orders') ? Order::latest()->take(20)->get() : collect([]);
        $notifications = Schema::hasTable('app_notifications') ? AppNotification::latest()->take(10)->get() : collect([]);

        // If medicines is empty, seed initial starter medicines
        if ($medicines->isEmpty() && Schema::hasTable('medicines')) {
            $starterMedicines = [
                ['name' => 'Omega 3 Premium', 'dose' => '1000mg · 60 softgels', 'price' => 245000, 'stock' => 84, 'category' => 'Vitamins', 'barcode' => '4780001001', 'requires_prescription' => false, 'description' => 'Daily heart and brain wellness support.'],
                ['name' => 'Vitamin D3 Daily', 'dose' => '2000 IU · 90 tablets', 'price' => 185000, 'stock' => 120, 'category' => 'Vitamins', 'barcode' => '4780001002', 'requires_prescription' => false, 'description' => 'Bone and immune system essentials.'],
                ['name' => 'Magnesium Complex', 'dose' => '400mg · 60 capsules', 'price' => 195000, 'stock' => 52, 'category' => 'Vitamins', 'barcode' => '4780001003', 'requires_prescription' => false, 'description' => 'Muscle recovery & relaxing sleep.'],
                ['name' => 'Daily Probiotic Plus', 'dose' => '10 Billion CFU · 30 cap', 'price' => 210000, 'stock' => 38, 'category' => 'Digestive', 'barcode' => '4780001004', 'requires_prescription' => false, 'description' => 'Gut microbiome balance and immunity.'],
                ['name' => 'Amoxicillin 500mg', 'dose' => '500mg · 20 capsules', 'price' => 68000, 'stock' => 24, 'category' => 'Antibiotics', 'barcode' => '4780001005', 'requires_prescription' => true, 'description' => 'Broad spectrum antibacterial prescription.'],
                ['name' => 'Lisinopril 10mg', 'dose' => '10mg · 30 tablets', 'price' => 54000, 'stock' => 65, 'category' => 'Cardio', 'barcode' => '4780001006', 'requires_prescription' => true, 'description' => 'Blood pressure and cardiovascular maintenance.'],
            ];
            foreach ($starterMedicines as $med) {
                Medicine::create($med);
            }
            $medicines = Medicine::all();
        }

        // If pharmacies is empty, seed initial pharmacies
        if ($pharmacies->isEmpty() && Schema::hasTable('pharmacies')) {
            $starterPharmacies = [
                ['name' => 'KUmed Central Pharmacy 24/7', 'address' => 'Amir Temur shoh koʻchasi, 108', 'phone' => '+998 71 200 00 24', 'is_duty_24_7' => true, 'working_hours' => '24/7 Kechayu-kunduz', 'latitude' => 41.311158, 'longitude' => 69.279737],
                ['name' => 'Shifo Farm Dorixonasi', 'address' => 'Beruniy koʻchasi, 14-uy', 'phone' => '+998 71 245 11 22', 'is_duty_24_7' => false, 'working_hours' => '08:00 - 23:00', 'latitude' => 41.345612, 'longitude' => 69.208453],
                ['name' => 'Kardiomed Filiali', 'address' => 'Chilonzor 9-mavze, 2-uy', 'phone' => '+998 71 277 88 99', 'is_duty_24_7' => true, 'working_hours' => '24/7 Kechayu-kunduz', 'latitude' => 41.278912, 'longitude' => 69.204561],
                ['name' => 'Grand Pharm Yunusobod', 'address' => 'Yunusobod 12-mavze, 4-uy', 'phone' => '+998 71 223 44 55', 'is_duty_24_7' => false, 'working_hours' => '08:00 - 22:00', 'latitude' => 41.365412, 'longitude' => 69.289123],
            ];
            foreach ($starterPharmacies as $ph) {
                Pharmacy::create($ph);
            }
            $pharmacies = Pharmacy::all();
        }

        return Inertia::render('welcome', [
            'medicines' => $medicines,
            'pharmacies' => $pharmacies,
            'orders' => $orders,
            'notifications' => $notifications,
        ]);
    }
}
