<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactMessageRequest;
use App\Models\ContactMessage;

class ContactController extends Controller
{
    public function store(ContactMessageRequest $request)
    {
        $data = $request->validated();
        if ($request->hasFile('attachment')) $data['attachment_path'] = $request->file('attachment')->store('contact-messages', 'public');
        unset($data['attachment']);
        return response()->json(['message' => 'Thank you. We will contact you soon.', 'contact_message' => ContactMessage::create($data)], 201);
    }
}