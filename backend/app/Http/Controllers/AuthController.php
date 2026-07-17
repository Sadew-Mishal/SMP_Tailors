<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:150', 'unique:users,email'],
            'phone' => ['required', 'string', 'max:30'],
            'password' => ['required', 'confirmed', Password::min(8)],
        ]);

        $user = User::create(['name' => $data['name'], 'email' => $data['email'], 'phone' => $data['phone'], 'password' => Hash::make($data['password'])]);
        $role = Role::firstOrCreate(['slug' => 'customer'], ['name' => 'Customer']);
        $user->roles()->attach($role);
        Customer::create(['user_id' => $user->id, 'full_name' => $user->name, 'phone' => $user->phone, 'email' => $user->email]);

        return response()->json(['user' => $user->load('roles'), 'token' => $user->createToken('customer')->plainTextToken], 201);
    }

    public function login(Request $request)
    {
        $credentials = $request->validate(['email' => ['required', 'email'], 'password' => ['required', 'string']]);
        $user = User::where('email', $credentials['email'])->with('roles')->first();
        if (! $user || ! Hash::check($credentials['password'], $user->password) || ! $user->is_active) {
            return response()->json(['message' => 'The login details are incorrect.'], 422);
        }
        return response()->json(['user' => $user, 'token' => $user->createToken('api')->plainTextToken]);
    }

    public function me(Request $request) { return response()->json($request->user()->load('roles', 'customer')); }
    public function logout(Request $request) { $request->user()->currentAccessToken()?->delete(); return response()->json(['message' => 'Logged out.']); }
}