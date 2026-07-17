<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Quotation extends Model
{
    use HasFactory, SoftDeletes;

    protected $guarded = [];
    protected $casts = ['items' => 'array', 'estimated_completion_date' => 'date', 'quotation_expiry_date' => 'date'];
    public function customOrder() { return $this->belongsTo(CustomOrder::class); }
}