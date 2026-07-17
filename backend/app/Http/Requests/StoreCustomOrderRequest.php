<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCustomOrderRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'customer.full_name' => ['required', 'string', 'max:120'],
            'customer.phone' => ['required', 'string', 'max:30'],
            'customer.whatsapp' => ['nullable', 'string', 'max:30'],
            'customer.email' => ['nullable', 'email', 'max:150'],
            'customer.address' => ['nullable', 'string', 'max:1000'],
            'customer.preferred_contact_method' => ['required', 'string', 'max:40'],
            'order.service_category' => ['required', 'string', 'max:120'],
            'order.product_type' => ['required', 'string', 'max:120'],
            'order.quantity' => ['required', 'integer', 'min:1', 'max:500'],
            'order.required_completion_date' => ['nullable', 'date', 'after_or_equal:today'],
            'order.order_purpose' => ['nullable', 'string', 'max:200'],
            'order.special_instructions' => ['nullable', 'string', 'max:3000'],
            'design' => ['nullable', 'array'],
            'measurements' => ['nullable'],
            'confirmations.measurements_accurate' => ['accepted'],
            'confirmations.required_date_correct' => ['accepted'],
            'confirmations.price_may_change' => ['accepted'],
            'confirmations.contact_allowed' => ['accepted'],
            'confirmations.deposit_may_be_required' => ['accepted'],
            'files.*' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:'.env('MAX_UPLOAD_KB', 5120)],
        ];
    }

    public function messages(): array
    {
        return [
            'customer.full_name.required' => 'Please enter your full name.',
            'customer.phone.required' => 'Please enter a phone number we can use for your order.',
            'order.product_type.required' => 'Please choose the garment or item you need.',
            'confirmations.*.accepted' => 'Please confirm this item before submitting the order.',
            'files.*.mimes' => 'Uploads must be JPG, JPEG, PNG, WebP, or PDF files.',
        ];
    }
}