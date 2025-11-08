<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\HotelController;
use App\Http\Controllers\Admin\PlanController;
use App\Http\Controllers\Admin\PlanFeatureController;
use App\Http\Controllers\Admin\PlanTypeController;
use App\Http\Controllers\Admin\VendorProfileController;
use App\Http\Controllers\HomepageController;
use App\Http\Controllers\PackageController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Vendor\DashboardController as VendorDashboardController;
use App\Http\Controllers\Vendor\RegisterProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/* Public Route */

Route::get('/', [HomepageController::class, 'index'])->name('homepage');
Route::get('/packages', [PackageController::class, 'index'])->name('packages');
Route::post('/packages/store', [PackageController::class, 'store'])->name('packages.store');

/* Private Route */
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::middleware('admin-access')->prefix('admin')->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index'])->name('admin.dashboard');
        Route::prefix('plans')->group(function () {
            Route::get('/', [PlanController::class, 'index'])->name('admin.plans');
            Route::get('/create', [PlanController::class, 'create'])->name('admin.plans.create');
            Route::post('/store', [PlanController::class, 'store'])->name('admin.plans.store');
        });
        Route::prefix('plan-types')->group(function () {
            Route::get('/', [PlanTypeController::class, 'index'])->name('admin.plan-types');
            Route::get('/create', [PlanTypeController::class, 'create'])->name('admin.plan-types.create');
            Route::post('/store', [PlanTypeController::class, 'store'])->name('admin.plan-types.store');
        });
        Route::prefix('plan-features')->group(function () {
            Route::get('/{plan}', [PlanFeatureController::class, 'index'])->name('admin.plan-features');
            Route::get('/create', [PlanFeatureController::class, 'create'])->name('admin.plan-features.create');
            Route::post('/store/{plan}', [PlanFeatureController::class, 'store'])->name('admin.plan-features.store');
        });
        Route::prefix('vendor-profiles')->group(function () {
            Route::get('/', [VendorProfileController::class, 'index'])->name('admin.vendor-profiles');
            // Route::get('/create', [PlanFeatureController::class, 'create'])->name('admin.plan-features.create');
            // Route::post('/store/{plan}', [PlanFeatureController::class, 'store'])->name('admin.plan-features.store');
        });
        Route::prefix('hotels')->group(function () {
            Route::get('/', [HotelController::class, 'index'])->name('admin.hotels');
            // Route::get('/create', [PlanFeatureController::class, 'create'])->name('admin.plan-features.create');
            // Route::post('/store/{plan}', [PlanFeatureController::class, 'store'])->name('admin.plan-features.store');
        });
    });

    Route::middleware('vendor-access')->prefix('vendor')->group(function () {
        Route::get('/register-profile', [RegisterProfileController::class, 'index'])->name('vendor.register-profile');
        Route::post('/register-profile/store', [RegisterProfileController::class, 'store'])->name('vendor.register-profile.store');
        Route::middleware('register-profile')->group(function () {
            Route::get('/dashboard', [VendorDashboardController::class, 'index'])->name('vendor.dashboard');
        });
    });
});

require __DIR__ . '/auth.php';


Route::fallback(function () {
    return abort('404');
});
