<?php

namespace App\Http\Controllers\Vendor;

use App\Http\Controllers\Controller;
use App\Models\VendorProfile;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

class RegisterProfileController extends Controller
{
    public function index()
    {
        $vendorProfile = auth()->user()->load(['vendorProfile.images'])->vendorProfile;

        return Inertia::render('Vendor/RegisterProfile', [
            'pageTitle' => 'Vendor Register Profile',
            'vendorProfile' => $vendorProfile,
        ]);
    }

    public function store(Request $request)
    {
        // Validate input first
        $validated = $request->validate([
            'company' => 'required|string|max:255',
            'company_email' => 'required|email|max:255',
            'address' => 'required|string|max:255',
            'website' => 'required|url|max:255',
            'telephone_number' => 'required|string|max:50',
            'mobile_number' => 'required|string|max:50',
            'country' => 'required|string|max:100',
            'city' => 'required|string|max:100',
            'street' => 'required|string|max:255',
            'lot' => 'required|string|max:50',
            'cover_photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120', // max 5MB
        ]);

        $user = $request->user();

        DB::beginTransaction();

        try {
            $vendorProfile = VendorProfile::firstOrNew(['user_id' => $user->id]);


            unset($validated['cover_photo']);
            // Update all fields
            $vendorProfile->fill($validated);
            $vendorProfile->status = $vendorProfile->exists ? $vendorProfile->status : 'pending';
            $vendorProfile->user_id = $user->id;
            $vendorProfile->save();


            // Handle cover photo upload
            if ($request->hasFile('cover_photo')) {
                $file = $request->file('cover_photo');
                $filename = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('public/uploads', $filename);

                // Delete previous cover photo (if exists)
                $oldImage = $vendorProfile->images()->where('collection', 'cover_photo')->first();
                if ($oldImage) {
                    $oldPath = 'public/uploads/' . $oldImage->filename;
                    if (Storage::exists($oldPath)) {
                        Storage::delete($oldPath);
                    }
                    $oldImage->delete();
                }

                // Create new image record
                $vendorProfile->images()->create([
                    'filename' => $filename,
                    'original_name' => $file->getClientOriginalName(),
                    'mime_type' => $file->getClientMimeType(),
                    'size' => $file->getSize(),
                    'collection' => 'cover_photo',
                ]);
            }

            DB::commit();

            $request->session()->flash('status', 'Task was successful!');
        } catch (\Exception $e) {
            DB::rollBack();

            if (isset($path) && Storage::exists($path)) {
                Storage::delete($path);
            }

            Log::error('VendorProfile store error: ' . $e->getMessage());

            return back()->withErrors([
                'error' => 'Something went wrong while saving your profile. Please try again.',
            ])->withInput();
        }
    }
}
