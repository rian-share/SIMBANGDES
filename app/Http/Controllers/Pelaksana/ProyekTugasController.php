<?php

namespace App\Http\Controllers\Pelaksana;

use App\Http\Controllers\Controller;
use App\Models\Proyek;
use Inertia\Inertia;
use Inertia\Response;

class ProyekTugasController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Pelaksana/Proyek/Index', ['proyek' => []]);
    }

    public function show(Proyek $proyek): Response
    {
        return Inertia::render('Pelaksana/Proyek/Show', [
            'proyek' => ['id' => $proyek->id, 'nama_proyek' => '', 'lokasi' => '', 'progres_aktual' => 0, 'target_progres' => 0, 'anggaran' => null],
            'laporan' => [],
            'bisaLapor' => false,
        ]);
    }
}
