<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Medicine extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'dose',
        'price',
        'stock',
        'category',
        'description',
        'barcode',
        'requires_prescription',
    ];

    protected $casts = [
        'price' => 'float',
        'stock' => 'integer',
        'requires_prescription' => 'boolean',
    ];
}
