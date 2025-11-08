<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Plan;
use App\Models\PlanFeature;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PlanFeatureController extends Controller
{
    public function index(Plan $plan): Response
    {
        $planFeatures = PlanFeature::where('plan_id', $plan->id)->latest()->paginate(10);
        return Inertia::render('Admin/PlanFeature/Index', compact(['plan', 'planFeatures']));
    }

    public function create(Plan $plan)
    {
        return Inertia::render('Admin/PlanFeature/Create', compact('plan'));
    }

    public function store(Request $request, Plan $plan)
    {
        $request->validate([
            'feature' => 'required|min:3|max:1000'
        ]);

        $planFeature = new PlanFeature();
        $planFeature->plan_id = $plan->id;
        $planFeature->feature = $request->feature;
        $planFeature->save();
    }
}
