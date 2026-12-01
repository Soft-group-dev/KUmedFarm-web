<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pharmacy extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'address',
        'phone',
        'is_duty_24_7',
        'latitude',
        'longitude',
        'working_hours',
    ];

    protected $casts = [
        'is_duty_24_7' => 'boolean',
        'latitude' => 'float',
        'longitude' => 'float',
    ];
}
