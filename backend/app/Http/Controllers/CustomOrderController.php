<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCustomOrderRequest;
use App\Models\Customer;
use App\Models\CustomOrder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class CustomOrderController extends Controller
{
    public function store(StoreCustomOrderRequest $request)
    {
        $data = $request->validated();
        $customerData = $data['customer'];
        $customer = Customer::firstOrCreate(
            ['phone' => $customerData['phone']],
            ['full_name' => $customerData['full_name'], 'whatsapp' => $customerData['whatsapp'] ?? null, 'email' => $customerData['email'] ?? null, 'address' => $customerData['address'] ?? null, 'preferred_contact_method' => $customerData['preferred_contact_method']]
        );

        $measurements = $request->input('measurements', $data['measurements'] ?? []);
        if (is_string($measurements)) {
            $measurements = json_decode($measurements, true) ?: [];
        }

        $orderNumber = 'TS-'.now()->format('ymd').'-'.Str::upper(Str::random(5));
        $order = CustomOrder::create([
            'order_number' => $orderNumber,
            'customer_id' => $customer->id,
            'customer_name' => $customerData['full_name'],
            'phone' => $customerData['phone'],
            'product_type' => $data['order']['product_type'],
            'service_category' => $data['order']['service_category'],
            'quantity' => $data['order']['quantity'],
            'required_completion_date' => $data['order']['required_completion_date'] ?? null,
            'customer_info' => $customerData,
            'order_details' => $data['order'],
            'design_details' => $data['design'] ?? [],
            'measurements' => $measurements,
            'confirmations' => $data['confirmations'] ?? [],
        ]);
        $order->statusHistory()->create(['status' => 'Request Received', 'note' => 'Order submitted by customer.']);

        foreach ($request->file('files', []) as $index => $file) {
            $path = $file->store('orders/'.$orderNumber, 'public');
            $order->files()->create([
                'type' => $request->input('file_types.'.$index, 'sample_design'),
                'original_name' => $file->getClientOriginalName(),
                'path' => $path,
                'mime_type' => $file->getMimeType(),
                'size' => $file->getSize(),
            ]);
        }

        return response()->json(['message' => 'Your custom order has been received.', 'order' => $order->load('files', 'statusHistory')], 201);
    }

    public function track(Request $request)
    {
        $data = $request->validate(['order_number' => ['required', 'string'], 'phone' => ['required', 'string']]);
        $order = CustomOrder::with(['statusHistory' => fn ($q) => $q->latest(), 'appointments', 'payments', 'quotations'])
            ->where('order_number', $data['order_number'])->where('phone', $data['phone'])->first();
        if (! $order) return response()->json(['message' => 'We could not find an order with those details.'], 404);
        return response()->json($order);
    }

    public function customerOrders(Request $request)
    {
        $customer = $request->user()->customer;
        return CustomOrder::with('quotations', 'appointments', 'payments')->where('customer_id', $customer?->id)->latest()->paginate(10);
    }
}