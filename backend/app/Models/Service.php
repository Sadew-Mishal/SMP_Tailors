<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Service extends Model
{
    use SoftDeletes;
    protected $guarded = [];
    protected $casts = ['fabric_options' => 'array', 'colour_options' => 'array', 'measurement_fields' => 'array', 'home_measurement_available' => 'boolean', 'shop_measurement_available' => 'boolean', 'is_active' => 'boolean'];
    public function category() { return $this->belongsTo(ServiceCategory::class, 'service_category_id'); }
}