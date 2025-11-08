<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VendorProfile extends Model
{
    /** @use HasFactory<\Database\Factories\VendorProfileFactory> */
    use HasFactory;
    protected $fillable = [
        'company',
        'company_email',
        'address',
        'website',
        'telephone_number',
        'mobile_number',
        'country',
        'city',
        'street',
        'lot',
        'cover_photo',
        'user_id',
        'status'
    ];


    public function images()
    {
        return $this->morphMany(Image::class, 'imageable');
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'created_at' => 'datetime:Y-m-d',
        ];
    }
}
