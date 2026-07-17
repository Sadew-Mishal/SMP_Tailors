<?php

use App\Http\Controllers\AccountController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CatalogController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\CustomOrderController;
use App\Http\Controllers\QuotationController;
use Illuminate\Support\Facades\Route;

Route::middleware('throttle:api')->group(function () {
    Route::get('/services', [CatalogController::class, 'services']);
    Route::get('/service-categories', [CatalogController::class, 'serviceCategories']);
    Route::get('/gallery', [CatalogController::class, 'gallery']);
    Route::get('/gallery-categories', [CatalogController::class, 'galleryCategories']);
    Route::get('/testimonials', [CatalogController::class, 'testimonials']);
    Route::post('/contact-messages', [ContactController::class, 'store'])->middleware('throttle:6,1');
    Route::post('/custom-orders', [CustomOrderController::class, 'store'])->middleware('throttle:4,1');
    Route::post('/order-tracking', [CustomOrderController::class, 'track'])->middleware('throttle:10,1');
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::put('/account/profile', [AccountController::class, 'updateProfile']);
    Route::get('/account/orders', [CustomOrderController::class, 'customerOrders']);
    Route::get('/account/measurement-profiles', [AccountController::class, 'measurementProfiles']);
    Route::post('/account/measurement-profiles', [AccountController::class, 'storeMeasurementProfile']);
    Route::post('/quotations/{quotation}/response', [QuotationController::class, 'respond']);
});

Route::middleware(['auth:sanctum', 'role:super-admin,tailor,measurement-staff,order-manager,content-manager'])->prefix('admin')->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard']);
    Route::get('/orders', [AdminController::class, 'orders']);
    Route::put('/orders/{order}', [AdminController::class, 'updateOrder']);
    Route::post('/orders/{order}/quotations', [AdminController::class, 'createQuotation']);
    Route::post('/orders/{order}/payments', [AdminController::class, 'recordPayment']);
    Route::get('/resource-counts', [AdminController::class, 'resourceCounts']);
});