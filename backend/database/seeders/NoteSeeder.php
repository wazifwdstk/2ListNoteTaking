<?php

namespace Database\Seeders;

use App\Models\Note;
use Illuminate\Database\Seeder;

class NoteSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Note::query()->delete();

        Note::create([
            'title' => 'Welcome to 2List',
            'content' => 'Create, edit, pin, and organize your notes.',
            'color' => 'var(--glass-bg-color)',
            'pinned' => true,
            'favourite' => false,
            'trash' => false,
            'tags' => ['welcome', 'app'],
            'date' => now(),
        ]);

        Note::create([
            'title' => 'University assignment',
            'content' => 'Configure Laravel, MySQL, and the React API integration.',
            'color' => 'rgba(59, 130, 246, 0.6)',
            'pinned' => false,
            'favourite' => true,
            'trash' => false,
            'tags' => ['school'],
            'date' => now()->subDay(),
        ]);

        Note::create([
            'title' => 'Shopping list',
            'content' => 'Notebook, pens, and sticky notes.',
            'color' => 'rgba(16, 185, 129, 0.6)',
            'pinned' => false,
            'favourite' => false,
            'trash' => false,
            'tags' => ['personal', 'todo'],
            'date' => now()->subDays(2),
        ]);
    }
}
