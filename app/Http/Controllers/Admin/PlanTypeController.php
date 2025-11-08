<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PlanType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PlanTypeController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/PlanType/Index', [
            'pageTitle' => 'Plan Type'
        ]);
    }


    public function create()
    {
        return Inertia::render('Admin/PlanType/Create', [
            'pageTitle' => 'Create Plan Type',
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        PlanType::create($validated);

        return Inertia::render('Admin/PlanType/Index');
    }
}
