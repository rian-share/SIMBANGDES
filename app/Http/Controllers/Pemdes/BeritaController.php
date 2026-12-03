<?php

namespace App\Http\Controllers\Pemdes;

use App\Http\Controllers\Controller;
use App\Models\BeritaPengumuman;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class BeritaController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Pemdes/Berita/Index', [
            'berita' => new LengthAwarePaginator([], 0, 10),
            'filter' => $request->only('kategori', 'status', 'q'),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Pemdes/Berita/Form');
    }

    public function store(): RedirectResponse
    {
        return back();
    }

    public function edit(BeritaPengumuman $berita): Response
    {
        return Inertia::render('Pemdes/Berita/Form');
    }

    public function update(BeritaPengumuman $berita): RedirectResponse
    {
        return back();
    }

    public function destroy(BeritaPengumuman $berita): RedirectResponse
    {
        return back();
    }
}
