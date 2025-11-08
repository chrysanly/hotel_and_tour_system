<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Image extends Model
{
    /** @use HasFactory<\Database\Factories\ImageFactory> */
    use HasFactory;

    protected $fillable = [
        'filename',
        'original_name',
        'mime_type',
        'size',
        'collection',
    ];

    protected $appends = ['image_url'];


    // Polymorphic relationship
    public function imageable()
    {
        return $this->morphTo();
    }

    public function getImageUrlAttribute(): ?string
    {
        $path = 'uploads/' . $this->filename;

        return Storage::exists('public/' . $path)
            ? Storage::url('public/' . $path)
            : asset('images/default-placeholder.png'); // fallback image
    }
}
