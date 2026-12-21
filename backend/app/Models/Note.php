<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'content',
        'color',
        'pinned',
        'favourite',
        'trash',
        'tags',
        'date',
    ];

    protected $casts = [
        'pinned' => 'boolean',
        'favourite' => 'boolean',
        'trash' => 'boolean',
        'tags' => 'array',
        'date' => 'datetime',
    ];
}
