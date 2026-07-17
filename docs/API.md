# API Documentation

Base URL: http://localhost:8000/api

Authentication uses Laravel Sanctum bearer tokens. Send Authorization: Bearer TOKEN for protected routes.

## Public Catalog

GET /services

Query parameters: search, category, per_page. Returns paginated active services with category, images, pricing, completion time, fabric options, colour options and measurement requirements.

GET /service-categories

Returns active service categories.

GET /gallery

Query parameters: search, category, featured, per_page. Returns paginated gallery items.

GET /gallery-categories

Returns gallery filters.

GET /testimonials

Returns approved testimonials.

## Authentication

POST /register

Payload: name, email, phone, password, password_confirmation.

POST /login

Payload: email, password. Returns user and token.

GET /me

Protected. Returns the authenticated user with roles and customer profile.

POST /logout

Protected. Revokes the current token.

## Custom Orders

POST /custom-orders

Public and rate limited. Accepts multipart form data for uploads.

Core fields:

- customer.full_name, customer.phone, customer.whatsapp, customer.email, customer.address, customer.preferred_contact_method
- order.service_category, order.product_type, order.quantity, order.required_completion_date, order.order_purpose, order.special_instructions
- design.preferred_colour, design.fabric_type, design.embroidery_required, design.printing_required, design.logo_required and style details
- measurements.method, measurements.garment, measurements.unit and measurements.values
- confirmations.measurements_accurate, confirmations.required_date_correct, confirmations.price_may_change, confirmations.contact_allowed, confirmations.deposit_may_be_required

Files may be uploaded as files[]. Supported: JPG, JPEG, PNG, WebP and PDF.

POST /order-tracking

Payload: order_number and phone. Returns customer name, product type, dates, status, payment status, appointments, timeline and notes.

## Customer Account

Protected routes:

- PUT /account/profile - update customer profile.
- GET /account/orders - list authenticated customer orders.
- GET /account/measurement-profiles - list saved measurement profiles.
- POST /account/measurement-profiles - save measurements for self or family member.
- POST /quotations/{quotation}/response - accept, reject or request changes.

Quotation response payload: status Accepted, Rejected or Changes Requested; optional message.

## Contact

POST /contact-messages

Public and rate limited. Payload: name, phone, email, subject, message, related_order_number and optional attachment.

## Admin

Protected by Sanctum and one of these roles: Super Admin, Tailor, Measurement Staff, Order Manager, Content Manager.

- GET /admin/dashboard - dashboard summary counts and revenue.
- GET /admin/orders - paginated order list with filters.
- PUT /admin/orders/{order} - update status, notes, due dates and tailor assignment.
- POST /admin/orders/{order}/quotations - create quotation.
- POST /admin/orders/{order}/payments - record payment.
- GET /admin/resource-counts - service, gallery, testimonial and message counts.

## Status Values

Order statuses: Request Received, Under Review, Measurements Required, Quotation Sent, Awaiting Customer Approval, Deposit Required, Order Confirmed, Fabric Received, Cutting Started, Stitching in Progress, First Fitting Required, Adjustments in Progress, Final Quality Check, Ready for Collection, Out for Delivery, Completed, Cancelled.

Payment statuses: Pending, Submitted for Verification, Verified, Partially Paid, Fully Paid, Rejected, Refunded.

Appointment statuses: Pending, Confirmed, Rescheduled, Completed, Cancelled.
