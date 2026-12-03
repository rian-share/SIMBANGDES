<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class GaleriController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Public/Galeri', [
            'foto' => new LengthAwarePaginator([], 0, 24),
            'filter' => $request->only('proyek', 'tahap', 'tahun'),
            'perTahap' => ['Sebelum' => 0, 'Saat' => 0, 'Sesudah' => 0],
            'opsi' => ['proyek' => [], 'tahun' => []],
        ]);
    }
}
