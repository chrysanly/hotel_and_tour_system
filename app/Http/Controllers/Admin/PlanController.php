<?php

namespace App\Http\Controllers\Admin;

use App\Enum\UserType;
use App\Http\Controllers\Controller;
use App\Models\Plan;
use App\Models\PlanType;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Enum;
use Inertia\Inertia;

class PlanController extends Controller
{
    public function index()
    {
        $plans = Plan::with('features')->latest()->paginate(5);

        return Inertia::render('Admin/Plan/Index', [
            'pageTitle' => 'Plan',
            'plans' => $plans,
        ]);
    }

    public function create()
    {
        $planType = PlanType::all();

        return Inertia::render('Admin/Plan/Create', [
            'pageTitle' => 'Create Plan',
            'planType' => $planType,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'plan_type' => 'required',
            'price' => 'required'
        ]);

        $plan = new Plan();
        $plan->plan_type_id = $request->plan_type;
        $plan->name = $request->name;
        $plan->price = $request->price;
        $plan->save();

        return Inertia::render('Admin/Plan/Index');
    }
}
