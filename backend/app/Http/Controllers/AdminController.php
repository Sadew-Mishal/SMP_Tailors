<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\ContactMessage;
use App\Models\Customer;
use App\Models\CustomOrder;
use App\Models\GalleryItem;
use App\Models\Payment;
use App\Models\Quotation;
use App\Models\Service;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminController extends Controller
{
    public function dashboard()
    {
        return response()->json([
            'total_customers' => Customer::count(),
            'new_order_requests' => CustomOrder::where('status', 'Request Received')->count(),
            'active_orders' => CustomOrder::whereNotIn('status', ['Completed', 'Cancelled'])->count(),
            'orders_awaiting_quotation' => CustomOrder::where('status', 'Under Review')->count(),
            'orders_awaiting_approval' => CustomOrder::where('status', 'Awaiting Customer Approval')->count(),
            'orders_requiring_fitting' => CustomOrder::where('status', 'like', '%Fitting%')->count(),
            'orders_due_this_week' => CustomOrder::whereBetween('required_completion_date', [now(), now()->addWeek()])->count(),
            'completed_orders' => CustomOrder::where('status', 'Completed')->count(),
            'pending_payments' => Payment::whereIn('payment_status', ['Pending', 'Submitted for Verification', 'Partially Paid'])->count(),
            'upcoming_appointments' => Appointment::whereDate('preferred_date', '>=', now())->count(),
            'monthly_revenue' => Payment::where('payment_status', 'Verified')->whereMonth('payment_date', now()->month)->sum('payment_amount'),
            'popular_services' => CustomOrder::selectRaw('product_type, count(*) as total')->groupBy('product_type')->orderByDesc('total')->limit(5)->get(),
        ]);
    }

    public function orders(Request $request)
    {
        $query = CustomOrder::with('customer', 'quotations', 'appointments', 'payments')->latest();
        if ($status = $request->query('status')) $query->where('status', $status);
        if ($search = $request->query('search')) $query->where(fn ($q) => $q->where('order_number', 'like', "%{$search}%")->orWhere('customer_name', 'like', "%{$search}%")->orWhere('phone', 'like', "%{$search}%"));
        return $query->paginate(15);
    }

    public function updateOrder(Request $request, CustomOrder $order)
    {
        $data = $request->validate(['status' => ['sometimes','string','max:80'], 'tailor_notes' => ['nullable','string','max:3000'], 'assigned_tailor_id' => ['nullable','exists:users,id'], 'required_completion_date' => ['nullable','date']]);
        $oldStatus = $order->status;
        $order->update($data);
        if (($data['status'] ?? $oldStatus) !== $oldStatus) $order->statusHistory()->create(['status' => $data['status'], 'note' => 'Status updated by admin.', 'changed_by' => $request->user()->id]);
        return response()->json($order->fresh('statusHistory'));
    }

    public function createQuotation(Request $request, CustomOrder $order)
    {
        $data = $request->validate([
            'items' => ['nullable','array'], 'fabric_cost' => ['nullable','numeric','min:0'], 'material_cost' => ['nullable','numeric','min:0'], 'tailoring_cost' => ['required','numeric','min:0'], 'embroidery_cost' => ['nullable','numeric','min:0'], 'printing_cost' => ['nullable','numeric','min:0'], 'additional_charges' => ['nullable','numeric','min:0'], 'discount' => ['nullable','numeric','min:0'], 'deposit_amount' => ['nullable','numeric','min:0'], 'estimated_completion_date' => ['nullable','date'], 'quotation_expiry_date' => ['nullable','date'], 'terms' => ['nullable','string','max:3000']
        ]);
        $sum = collect(['fabric_cost','material_cost','tailoring_cost','embroidery_cost','printing_cost','additional_charges'])->sum(fn ($key) => (float) ($data[$key] ?? 0));
        $data['total_amount'] = max(0, $sum - (float) ($data['discount'] ?? 0));
        $data['quotation_number'] = 'QT-'.now()->format('ymd').'-'.Str::upper(Str::random(4));
        $quotation = $order->quotations()->create($data);
        $order->update(['status' => 'Quotation Sent']);
        $order->statusHistory()->create(['status' => 'Quotation Sent', 'note' => 'Quotation created.', 'changed_by' => $request->user()->id]);
        return response()->json($quotation, 201);
    }

    public function recordPayment(Request $request, CustomOrder $order)
    {
        $data = $request->validate(['payment_amount' => ['required','numeric','min:1'], 'payment_type' => ['required','string'], 'payment_method' => ['required','string'], 'payment_date' => ['nullable','date'], 'transaction_reference' => ['nullable','string'], 'payment_status' => ['required','string'], 'admin_notes' => ['nullable','string']]);
        $payment = $order->payments()->create($data);
        $order->update(['payment_status' => $data['payment_status']]);
        return response()->json($payment, 201);
    }

    public function resourceCounts()
    {
        return ['services' => Service::count(), 'gallery_items' => GalleryItem::count(), 'testimonials' => Testimonial::count(), 'messages' => ContactMessage::count()];
    }
}