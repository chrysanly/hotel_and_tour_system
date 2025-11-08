<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>404 - Page Not Found</title>
    @vite('resources/css/app.css')
</head>

<body class="bg-gray-50 flex items-center justify-center min-h-screen">
    <div class="text-center px-6">
        <h1 class="text-9xl font-extrabold text-indigo-600 tracking-widest">404</h1>
        <div class="bg-indigo-600 text-white px-4 py-1 text-sm rounded rotate-12 inline-block mt-2">
            Page Not Found
        </div>

        <p class="text-gray-600 mt-6 text-lg">
            Sorry, the page you're looking for doesn’t exist or has been moved.
        </p>

        <div class="mt-8">
            <a
                href="{{ auth()->user()->isAdmin === 1 ? route('admin.dashboard') : route('vendor.dashboard') }}"
                class="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition">
                Go Home
            </a>

        </div>
    </div>
</body>

</html>