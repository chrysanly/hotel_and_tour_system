<?php

use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('vendor_profiles', function (Blueprint $table) {
            $table->id();
            $table->string('company');
            $table->string('company_email');
            $table->string('address');
            $table->string('telephone_number', 25);
            $table->string('mobile_number', 25);
            $table->string('website', 50);
            $table->foreignIdFor(User::class);
            $table->string('status');
            $table->string('country');
            $table->string('city');
            $table->string('street');
            $table->string('lot');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vendor_profiles');
    }
};
