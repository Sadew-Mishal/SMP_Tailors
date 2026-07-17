<?php

namespace App\Http\Controllers;

use App\Models\GalleryCategory;
use App\Models\GalleryItem;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\Testimonial;
use Illuminate\Http\Request;

class CatalogController extends Controller
{
    public function services(Request $request)
    {
        $query = Service::with('category')->where('is_active', true);
        if ($search = $request->query('search')) $query->where(fn ($q) => $q->where('name', 'like', "%{$search}%")->orWhere('description', 'like', "%{$search}%"));
        if ($category = $request->query('category')) $query->whereHas('category', fn ($q) => $q->where('slug', $category)->orWhere('name', $category));
        return $query->latest()->paginate((int) $request->query('per_page', 12));
    }

    public function serviceCategories() { return ServiceCategory::where('is_active', true)->orderBy('name')->get(); }

    public function gallery(Request $request)
    {
        $query = GalleryItem::with('category')->latest();
        if ($request->boolean('featured')) $query->where('is_featured', true);
        if ($search = $request->query('search')) $query->where(fn ($q) => $q->where('title', 'like', "%{$search}%")->orWhere('description', 'like', "%{$search}%"));
        if ($category = $request->query('category')) $query->whereHas('category', fn ($q) => $q->where('slug', $category)->orWhere('name', $category));
        return $query->paginate((int) $request->query('per_page', 18));
    }

    public function galleryCategories() { return GalleryCategory::orderBy('name')->get(); }
    public function testimonials() { return Testimonial::where('is_approved', true)->latest()->get(); }
}