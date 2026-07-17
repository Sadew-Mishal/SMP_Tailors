<?php

namespace App\Http\Controllers;

use App\Models\MeasurementProfile;
use Illuminate\Http\Request;

class AccountController extends Controller
{
    public function updateProfile(Request $request)
    {
        $data = $request->validate(['name' => ['required','string','max:120'], 'phone' => ['nullable','string','max:30'], 'address' => ['nullable','string','max:1000']]);
        $user = $request->user();
        $user->update(['name' => $data['name'], 'phone' => $data['phone'] ?? $user->phone]);
        $user->customer?->update(['full_name' => $data['name'], 'phone' => $data['phone'] ?? $user->phone, 'address' => $data['address'] ?? null]);
        return response()->json($user->load('customer'));
    }

    public function measurementProfiles(Request $request)
    {
        return MeasurementProfile::where('customer_id', $request->user()->customer?->id)->latest()->get();
    }

    public function storeMeasurementProfile(Request $request)
    {
        $data = $request->validate([
            'profile_name' => ['required','string','max:120'], 'person_name' => ['required','string','max:120'], 'gender' => ['nullable','string','max:40'], 'age_group' => ['nullable','string','max:40'], 'preferred_unit' => ['required','in:cm,in'], 'measurement_date' => ['nullable','date'], 'measurements' => ['required','array'], 'notes' => ['nullable','string','max:1500'],
        ]);
        $data['customer_id'] = $request->user()->customer?->id;
        return response()->json(MeasurementProfile::create($data), 201);
    }
}