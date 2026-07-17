# SMP Tailors Platform

A complete React + Laravel starter platform for a small garment and custom tailoring business. It includes a responsive public website, multi-step custom order workflow, dynamic measurement forms, public order tracking, customer account screens, an admin dashboard, Laravel REST API routes, MySQL migrations, Sanctum authentication, file upload validation, seed data and API documentation.

## Folder Structure

- frontend/ - React with Vite, Tailwind CSS, Lucide React icons and responsive pages.
- backend/ - Laravel REST API source, Sanctum authentication, migrations, seeders, controllers and models.
- docs/API.md - Endpoint reference and example payloads.

## Main Features

- Public pages: Home, About Us, Services, Custom Order, Measurement Guide, Gallery, Order Tracking, Contact Us, Login and Register.
- Multi-step custom order form with draft saving, validation, file uploads, dynamic garment measurements and print-friendly success summary.
- Customer account area for profile, saved measurement profiles, submitted orders, quotation/payment/fitting placeholders and invoice download action.
- Admin dashboard for order, customer, service, gallery, testimonial, contact, quotation, payment and appointment management workflows.
- Laravel API with role-based access control, Sanctum tokens, upload validation, rate-limited public forms, soft deletes, indexes and relational schema.
- Seed data for one super admin, one tailor, five customers, ten service categories, fifteen services, gallery items, orders, quotations, appointments, payments and testimonials.

## Requirements

- PHP 8.2+
- Composer
- Node.js 18+
- npm
- MySQL 8+

## Backend Setup

1. cd backend
2. composer install
3. cp .env.example .env
4. php artisan key:generate
5. Create a MySQL database named tailor_shop.
6. Update .env if your MySQL username or password is different.
7. php artisan storage:link
8. php artisan migrate --seed
9. php artisan serve --host=127.0.0.1 --port=8000

Default test credentials:

- Super Admin: admin@tailorshop.test / Password123!
- Tailor: tailor@tailorshop.test / Password123!
- Sample customers: seeded customer emails use Password123!

## Frontend Setup

1. cd frontend
2. npm install
3. cp .env.example .env
4. npm run dev
5. Open http://localhost:5173

The frontend calls VITE_API_URL=http://localhost:8000/api. If the API is not running, key public flows still use local demo data so the interface can be reviewed.

## Integration Placeholders

Third-party services need provider keys before production use:

- WhatsApp: set WHATSAPP_BUSINESS_NUMBER in backend/.env and VITE_WHATSAPP_NUMBER in frontend/.env.
- Email: configure Laravel mail settings in backend/.env.
- SMS: add the provider key to SMS_PROVIDER_KEY and connect the notification sender.
- Google Maps: set GOOGLE_MAPS_EMBED_URL and replace the map placeholder in the Contact page.
- Online payments: set ONLINE_PAYMENT_PUBLIC_KEY and ONLINE_PAYMENT_SECRET_KEY, then connect the payment verification flow.

## Security Notes

The API uses Laravel validation, Sanctum token authentication, role middleware, public form rate limiting, hashed passwords, file type/size checks, soft deletes and relationship-scoped customer order access. Before production, enable HTTPS, review CORS domains, configure backups, add queue workers for notifications and replace placeholder images with business-owned assets.

## Useful Commands

Backend: php artisan migrate:fresh --seed, php artisan route:list, php artisan test.
Frontend: npm run dev, npm run build, npm run preview.

## Customization

Update business details, services, pricing, gallery images and measurement options in the database seeders and admin screens. Replace placeholder images with real completed work under Laravel public storage or a CDN.

Note: the backend targets Laravel 12 because current Composer security policy blocks the older Laravel 11 range.
