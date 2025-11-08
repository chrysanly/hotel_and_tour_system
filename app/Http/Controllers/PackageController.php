<?php

namespace App\Http\Controllers;

use App\Models\Plan;
use App\Models\VendorPlan;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PackageController extends Controller
{
    public function index()
    {
        $packages = Plan::with('features')->latest()->get();
        $pageTitle = 'Vendor Dashboard';
        return Inertia::render('Packages', compact(['packages', 'pageTitle']));
    }

    public function store(Request $request)
    {
        $vendorPlan = new VendorPlan();
        $vendorPlan->plan_id = $request->plan_id;
        $vendorPlan->user_id = auth()->user()->id;
        $vendorPlan->save();

        return redirect()->route('vendor.dashboard');
    }
}
