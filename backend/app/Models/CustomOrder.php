<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class CustomOrder extends Model
{
    use SoftDeletes;
    protected $guarded = [];
    protected $casts = ['customer_info' => 'array', 'order_details' => 'array', 'design_details' => 'array', 'measurements' => 'array', 'confirmations' => 'array', 'required_completion_date' => 'date'];
    public function customer() { return $this->belongsTo(Customer::class); }
    public function files() { return $this->hasMany(OrderFile::class); }
    public function statusHistory() { return $this->hasMany(OrderStatusHistory::class); }
    public function quotations() { return $this->hasMany(Quotation::class); }
    public function appointments() { return $this->hasMany(Appointment::class); }
    public function payments() { return $this->hasMany(Payment::class); }
}