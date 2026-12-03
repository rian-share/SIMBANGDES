<?php

namespace App\Http\Controllers\Pemdes;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class DashboardPemdesController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Pemdes/Dashboard', [
            'kpi' => ['total' => 0, 'berjalan' => 0, 'selesai' => 0, 'terlambat' => 0, 'pagu' => 0, 'realisasi' => 0, 'sisa' => 0],
            'statusProyek' => [],
            'anggaranPerProyek' => [],
            'laporanMenunggu' => [],
            'proyekBerisiko' => [],
        ]);
    }
}
