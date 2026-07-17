<?php

namespace Database\Seeders;

use App\Models\Appointment;
use App\Models\Customer;
use App\Models\CustomOrder;
use App\Models\GalleryCategory;
use App\Models\GalleryItem;
use App\Models\Payment;
use App\Models\Quotation;
use App\Models\Role;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $roles = collect([
            ['name' => 'Super Admin', 'slug' => 'super-admin'],
            ['name' => 'Tailor', 'slug' => 'tailor'],
            ['name' => 'Measurement Staff', 'slug' => 'measurement-staff'],
            ['name' => 'Order Manager', 'slug' => 'order-manager'],
            ['name' => 'Content Manager', 'slug' => 'content-manager'],
            ['name' => 'Customer', 'slug' => 'customer'],
        ])->map(fn ($role) => Role::firstOrCreate(['slug' => $role['slug']], $role));

        $admin = User::firstOrCreate(['email' => 'admin@tailorshop.test'], ['name' => 'Super Administrator', 'phone' => '0770000001', 'password' => Hash::make('Password123!')]);
        $admin->roles()->syncWithoutDetaching([$roles->firstWhere('slug', 'super-admin')->id]);
        $tailor = User::firstOrCreate(['email' => 'tailor@tailorshop.test'], ['name' => 'Lead Tailor', 'phone' => '0770000002', 'password' => Hash::make('Password123!')]);
        $tailor->roles()->syncWithoutDetaching([$roles->firstWhere('slug', 'tailor')->id]);

        $categoryNames = ['Mens Wear','Womens Wear','Childrens Wear','Uniforms','Wedding Wear','Party Wear','Band and Ceremonial Wear','Curtains and Home Items','Sports and Sublimation Wear','Alterations'];
        $categories = collect($categoryNames)->mapWithKeys(fn ($name) => [Str::slug($name) => ServiceCategory::firstOrCreate(['slug' => Str::slug($name)], ['name' => $name, 'image_url' => 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80'])]);

        $serviceData = [
            ['Custom Shirts', 'Mens Wear', 'Made-to-measure shirts with collar, cuff, pocket and fabric choices.', 'Price depends on design', '5 to 10 days', ['cotton','linen','poly-cotton'], ['white','blue','black','cream'], ['neck','shoulder','chest','waist','shirt_length','sleeve_length']],
            ['Trousers and Shorts', 'Mens Wear', 'Office trousers, casual trousers and shorts tailored to size.', 'From LKR 2,500', '4 to 7 days', ['gabardine','cotton','linen'], ['black','navy','grey','khaki'], ['waist','hip','thigh','inseam','trouser_length']],
            ['Saree Jackets', 'Womens Wear', 'Elegant saree jackets and blouses with lining, embroidery and neck designs.', 'From LKR 3,000', '5 to 12 days', ['silk','cotton','brocade','satin'], ['burgundy','gold','cream','green'], ['bust','under_bust','waist','shoulder','blouse_length','sleeve_length']],
            ['Ladies Frocks', 'Womens Wear', 'Custom frocks for daily wear, parties, ceremonies and events.', 'Price depends on design', '7 to 14 days', ['cotton','chiffon','satin','lace'], ['pink','navy','cream','maroon'], ['bust','waist','hip','dress_length','sleeve_length']],
            ['School Uniforms', 'Uniforms', 'Durable uniforms for schools with individual and bulk ordering.', 'From LKR 1,800', '7 to 21 days', ['white cotton','drill','poly-cotton'], ['white','blue','grey'], ['shirt','trouser','skirt','frock']],
            ['Office Uniforms', 'Uniforms', 'Company shirts, trousers, skirts, blouses and branded uniform sets.', 'Bulk quotation', '10 to 30 days', ['poly-cotton','gabardine','oxford'], ['navy','black','white','brand colors'], ['shirt','trouser','skirt','blouse']],
            ['Band Coat Kits', 'Band and Ceremonial Wear', 'Complete band uniforms for schools, army bands and music groups.', 'Quotation required', '21 to 45 days', ['twill','drill','suiting'], ['red','navy','white','gold'], ['chest','waist','hip','shoulder','coat_length','trouser_length']],
            ['Army Style Uniforms', 'Band and Ceremonial Wear', 'Ceremonial and army-style uniforms with badges, rank details and accessories.', 'Quotation required', '14 to 35 days', ['drill','twill','suiting'], ['khaki','olive','navy','white'], ['coat','trouser','cap']],
            ['Wedding Dresses', 'Wedding Wear', 'Custom bridal and wedding party dresses with fitting appointments.', 'Quotation required', '30 to 90 days', ['lace','satin','tulle','silk'], ['white','ivory','champagne'], ['bust','waist','hip','shoulder','waist_to_floor']],
            ['Party Dresses', 'Party Wear', 'Made-to-order party dresses, evening wear and event outfits.', 'Price depends on design', '10 to 25 days', ['satin','chiffon','velvet','lace'], ['burgundy','gold','black','emerald'], ['bust','waist','hip','dress_length']],
            ['Curtains', 'Curtains and Home Items', 'Curtains in any design with pleat, lining and panel choices.', 'Price depends on fabric', '5 to 14 days', ['linen','blackout','sheer','cotton'], ['cream','gold','navy','grey'], ['window_width','window_height','rod_width','curtain_length']],
            ['Coats and Blazers', 'Mens Wear', 'Smart coats and blazers for work, events and ceremonies.', 'From LKR 8,500', '10 to 20 days', ['suiting','linen','tweed'], ['navy','black','charcoal','brown'], ['chest','waist','hip','shoulder','coat_length','sleeve_length']],
            ['Sublimation Jackets', 'Sports and Sublimation Wear', 'Printed jackets for teams, schools, clubs and organizations.', 'Bulk quotation', '14 to 30 days', ['sports polyester','microfiber'], ['team colors','custom print'], ['chest','waist','sleeve_length','jacket_length']],
            ['Sportswear', 'Sports and Sublimation Wear', 'Team jerseys, shorts, tracksuits and training wear.', 'Bulk quotation', '10 to 25 days', ['dry-fit','polyester','mesh'], ['team colors','custom print'], ['chest','waist','hip','length']],
            ['Alterations and Repairs', 'Alterations', 'Dress resizing, zip replacement, hemming and garment repairs.', 'From LKR 500', '1 to 5 days', ['customer garment'], ['existing color'], ['area_to_alter','required_finish']],
        ];

        foreach ($serviceData as [$name, $category, $description, $price, $time, $fabrics, $colours, $fields]) {
            Service::firstOrCreate(['slug' => Str::slug($name)], [
                'service_category_id' => $categories[Str::slug($category)]->id,
                'name' => $name,
                'description' => $description,
                'image_url' => 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=900&q=80',
                'starting_price' => $price,
                'estimated_completion_time' => $time,
                'fabric_options' => $fabrics,
                'colour_options' => $colours,
                'measurement_fields' => $fields,
                'home_measurement_available' => true,
                'shop_measurement_available' => true,
            ]);
        }

        $customers = collect([
            ['Amani Perera','0771234501','amani@example.test'], ['Nimal Fernando','0771234502','nimal@example.test'], ['Kavindi Silva','0771234503','kavindi@example.test'], ['Rashmi Jayawardena','0771234504','rashmi@example.test'], ['Sunil Bandara','0771234505','sunil@example.test'],
        ])->map(function ($row) use ($roles) {
            [$name, $phone, $email] = $row;
            $user = User::firstOrCreate(['email' => $email], ['name' => $name, 'phone' => $phone, 'password' => Hash::make('Password123!')]);
            $user->roles()->syncWithoutDetaching([$roles->firstWhere('slug', 'customer')->id]);
            return Customer::firstOrCreate(['phone' => $phone], ['user_id' => $user->id, 'full_name' => $name, 'email' => $email, 'whatsapp' => $phone, 'address' => 'Shop address placeholder, Colombo', 'preferred_contact_method' => 'WhatsApp']);
        });

        $statuses = ['Request Received','Under Review','Quotation Sent','Awaiting Customer Approval','Cutting Started','Stitching in Progress','First Fitting Required','Ready for Collection','Completed'];
        foreach ($customers as $index => $customer) {
            $order = CustomOrder::firstOrCreate(['order_number' => 'TS-260101-'.($index + 100)], [
                'customer_id' => $customer->id,
                'customer_name' => $customer->full_name,
                'phone' => $customer->phone,
                'product_type' => $serviceData[$index][0],
                'service_category' => $serviceData[$index][1],
                'quantity' => $index + 1,
                'status' => $statuses[$index],
                'payment_status' => $index % 2 ? 'Partially Paid' : 'Pending',
                'required_completion_date' => now()->addDays(10 + $index),
                'customer_info' => ['full_name' => $customer->full_name, 'phone' => $customer->phone, 'whatsapp' => $customer->whatsapp, 'email' => $customer->email, 'preferred_contact_method' => 'WhatsApp'],
                'order_details' => ['service_category' => $serviceData[$index][1], 'product_type' => $serviceData[$index][0], 'quantity' => $index + 1, 'delivery_method' => 'Shop collection'],
                'design_details' => ['preferred_colour' => 'Navy', 'fabric_type' => 'Customer choice', 'design_description' => 'Sample seeded order for testing.'],
                'measurements' => ['unit' => 'cm', 'values' => ['chest' => 92 + $index, 'waist' => 80 + $index]],
                'confirmations' => ['measurements_accurate' => true, 'required_date_correct' => true, 'price_may_change' => true, 'contact_allowed' => true, 'deposit_may_be_required' => true],
                'assigned_tailor_id' => $index % 2 ? null : User::where('email','tailor@tailorshop.test')->value('id'),
            ]);
            $order->statusHistory()->firstOrCreate(['status' => $order->status], ['note' => 'Seeded status for demo.']);
            Quotation::firstOrCreate(['quotation_number' => 'QT-260101-'.($index + 100)], ['custom_order_id' => $order->id, 'tailoring_cost' => 4500 + ($index * 1000), 'deposit_amount' => 1500, 'total_amount' => 4500 + ($index * 1000), 'estimated_completion_date' => now()->addDays(14), 'quotation_expiry_date' => now()->addDays(7), 'terms' => 'Final fit may require minor adjustments.', 'status' => $index % 2 ? 'Sent' : 'Accepted']);
            Appointment::firstOrCreate(['custom_order_id' => $order->id, 'appointment_type' => 'First fitting'], ['customer_id' => $customer->id, 'preferred_date' => now()->addDays(5 + $index), 'preferred_time' => '10:00 AM', 'notes' => 'Seeded appointment.', 'status' => 'Confirmed']);
            Payment::firstOrCreate(['custom_order_id' => $order->id, 'transaction_reference' => 'SEED-'.$index], ['payment_amount' => 1500, 'payment_type' => 'Deposit payment', 'payment_method' => 'Cash payment', 'payment_date' => now(), 'payment_status' => $index % 2 ? 'Partially Paid' : 'Pending']);
        }

        $galleryCategories = collect(['Curtains','Band Coat Kits','Saree Jackets','Frocks','Uniforms','Shirts','Trousers','Wedding Dresses','Party Dresses','Coats','Blazers','Sublimation Jackets','Alterations'])
            ->mapWithKeys(fn ($name) => [Str::slug($name) => GalleryCategory::firstOrCreate(['slug' => Str::slug($name)], ['name' => $name])]);
        foreach ($galleryCategories as $slug => $category) {
            GalleryItem::firstOrCreate(['title' => $category->name.' sample work'], ['gallery_category_id' => $category->id, 'description' => 'Completed custom tailoring project, ready to replace with real shop photos.', 'image_url' => 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80', 'is_featured' => in_array($slug, ['saree-jackets','wedding-dresses','uniforms'])]);
        }

        foreach ([['Amani Perera','Saree Jacket','Beautiful stitching and perfect fit.'], ['Nimal Fernando','School Uniforms','The uniforms were ready on time and very neat.'], ['Kavindi Silva','Wedding Dress','They handled every fitting with patience and care.']] as $review) {
            Testimonial::firstOrCreate(['customer_name' => $review[0], 'service_name' => $review[1]], ['rating' => 5, 'message' => $review[2], 'is_featured' => true, 'is_approved' => true]);
        }
    }
}