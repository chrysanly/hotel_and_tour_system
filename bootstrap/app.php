<?php

use App\Http\Middleware\AdminAccess;
use App\Http\Middleware\VendorAccess;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\VendorRegisterCompanyProfile;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets::class,
            HandleInertiaRequests::class,
        ]);

        $middleware->alias([
            'admin-access' => AdminAccess::class,
            'vendor-access' => VendorAccess::class,
            'register-profile' => VendorRegisterCompanyProfile::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
