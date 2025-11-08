<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

class VendorRegisterCompanyProfile
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user()->load('vendorProfile');

        // Check if vendor profile is missing

        if ($user->isAdmin === 0 && !$user->vendorProfile) {
            return redirect()->route('vendor.register-profile')->with('warning', 'Please Register your company profile first');
        }

        return $next($request);
    }
}
