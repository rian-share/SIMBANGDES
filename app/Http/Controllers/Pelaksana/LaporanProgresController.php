<?php

namespace App\Http\Controllers\Pelaksana;

use App\Http\Controllers\Controller;
use App\Models\LaporanProgres;
use App\Models\Proyek;
use Illuminate\Http\RedirectResponse;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class LaporanProgresController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Pelaksana/Laporan/Index', [
            'laporan' => new LengthAwarePaginator([], 0, 10),
        ]);
    }

    public function create(Proyek $proyek): Response
    {
        return Inertia::render('Pelaksana/Laporan/Form', [
            'proyek' => ['id' => $proyek->id, 'nama_proyek' => '', 'progres_aktual' => 0],
        ]);
    }

    public function store(Proyek $proyek): RedirectResponse
    {
        return back();
    }

    public function edit(LaporanProgres $laporan): Response
    {
        return Inertia::render('Pelaksana/Laporan/Form', [
            'proyek' => ['id' => $laporan->proyek_id, 'nama_proyek' => '', 'progres_aktual' => 0],
        ]);
    }

    public function update(LaporanProgres $laporan): RedirectResponse
    {
        return back();
    }
}
