<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use App\Models\BeritaPengumuman;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class BeritaPublikController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Public/Berita/Index', [
            'berita' => new LengthAwarePaginator([], 0, 9),
            'pengumumanTerbaru' => [],
            'filter' => $request->only('kategori', 'q'),
        ]);
    }

    public function show(BeritaPengumuman $berita): Response
    {
        return Inertia::render('Public/Berita/Show', [
            'berita' => ['id' => $berita->id, 'judul' => '', 'ringkasan' => '', 'konten' => '', 'penulis' => '-'],
            'lainnya' => [],
        ]);
    }
}
