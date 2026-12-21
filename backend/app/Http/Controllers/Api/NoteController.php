<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Note;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    // Return notes, optionally filtered by text, tag/category, or exact category.
    public function index(Request $request)
    {
        $notes = Note::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->input('search');
                $query->where(function ($query) use ($search) {
                    $query->where('title', 'like', "%{$search}%")
                        ->orWhere('content', 'like', "%{$search}%")
                        ->orWhere('tags', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('category'), function ($query) use ($request) {
                $category = $request->input('category');
                $query->whereJsonContains('tags', $category);
            })
            ->orderByDesc('pinned')
            ->orderByDesc('date')
            ->get();

        return response()->json($notes);
    }

    public function show(Note $note)
    {
        return response()->json($note);
    }

    // Create with frontend defaults so a blank/new note remains valid.
    public function store(Request $request)
    {
        $validated = $this->validateNote($request);
        $note = Note::create(array_merge([
            'title' => '',
            'content' => '',
            'color' => 'var(--glass-bg-color)',
            'pinned' => false,
            'favourite' => false,
            'trash' => false,
            'tags' => [],
            'date' => now(),
        ], $validated));

        return response()->json($note, 201);
    }

    public function update(Request $request, Note $note)
    {
        $validated = $this->validateNote($request);
        $note->update($validated);

        return response()->json($note);
    }

    public function destroy(Note $note)
    {
        $note->delete();

        return response()->noContent();
    }

    // Toggling is convenient for the existing UI. A supplied pinned value sets it explicitly.
    public function pin(Request $request, Note $note)
    {
        $validated = $request->validate([
            'pinned' => ['sometimes', 'boolean'],
        ]);

        $note->pinned = array_key_exists('pinned', $validated)
            ? (bool) $validated['pinned']
            : ! $note->pinned;
        $note->save();

        return response()->json($note);
    }

    private function validateNote(Request $request): array
    {
        return $request->validate([
            'title' => ['sometimes', 'nullable', 'string'],
            'content' => ['sometimes', 'nullable', 'string'],
            'color' => ['sometimes', 'nullable', 'string'],
            'pinned' => ['sometimes', 'boolean'],
            'favourite' => ['sometimes', 'boolean'],
            'trash' => ['sometimes', 'boolean'],
            'tags' => ['sometimes', 'nullable', 'array'],
            'tags.*' => ['string'],
            'date' => ['sometimes', 'nullable', 'date'],
        ]);
    }
}
