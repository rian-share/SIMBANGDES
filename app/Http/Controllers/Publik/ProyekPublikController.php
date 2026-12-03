<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use App\Models\Proyek;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class ProyekPublikController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Public/Proyek/Index', [
            'proyek' => new LengthAwarePaginator([], 0, 9),
            'filter' => $request->only('q', 'status', 'kategori', 'tahun'),
            'opsi' => ['kategori' => [], 'tahun' => []],
        ]);
    }

    public function show(Proyek $proyek): Response
    {
        return Inertia::render('Public/Proyek/Show', [
            'proyek' => ['id' => $proyek->id, 'nama_proyek' => '', 'lokasi' => '', 'progres_aktual' => 0, 'target_progres' => 0, 'anggaran' => null],
            'riwayat' => [],
            'galeri' => (object) [],
        ]);
    }
}
