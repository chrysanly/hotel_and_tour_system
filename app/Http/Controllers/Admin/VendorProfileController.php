<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\VendorPlan;
use App\Models\VendorProfile;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VendorProfileController extends Controller
{
    public function index()
    {
        $vendorProfiles = VendorProfile::latest()->paginate(10);
        return Inertia::render('Admin/VendorProfile/Index', [
            'pageTitle' => 'Vendor Profiles',
            'vendorProfiles' => $vendorProfiles,
        ]);
    }
}
