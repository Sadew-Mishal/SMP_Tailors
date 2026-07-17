<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $guarded = [];
    protected $hidden = ['password', 'remember_token'];
    protected $casts = ['email_verified_at' => 'datetime', 'password' => 'hashed', 'is_active' => 'boolean'];

    public function roles() { return $this->belongsToMany(Role::class); }
    public function customer() { return $this->hasOne(Customer::class); }
    public function orders() { return $this->hasMany(CustomOrder::class, 'customer_id'); }
    public function hasRole(string $role): bool { return $this->roles->contains('slug', $role); }
    public function hasAnyRole(array $roles): bool { return $this->roles->whereIn('slug', $roles)->isNotEmpty(); }
}