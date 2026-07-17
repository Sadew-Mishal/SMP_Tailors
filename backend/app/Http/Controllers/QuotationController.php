<?php

namespace App\Http\Controllers;

use App\Models\Quotation;
use Illuminate\Http\Request;

class QuotationController extends Controller
{
    public function respond(Request $request, Quotation $quotation)
    {
        $data = $request->validate(['status' => ['required','in:Accepted,Rejected,Changes Requested'], 'message' => ['nullable','string','max:1500']]);
        $quotation->update(['status' => $data['status']]);
        $quotation->customOrder?->statusHistory()->create(['status' => 'Quotation '.$data['status'], 'note' => $data['message'] ?? null]);
        return response()->json($quotation->fresh());
    }
}