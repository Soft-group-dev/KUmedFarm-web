<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CrmClient extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'director',
        'phone',
        'city',
        'balance',
        'tier',
        'last_visit',
        'assigned_agent',
    ];
}
