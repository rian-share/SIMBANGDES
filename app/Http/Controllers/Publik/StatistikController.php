<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class StatistikController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Public/Statistik', [
            'ringkasan' => ['jumlah_proyek' => 0, 'rata_progres' => 0],
            'uang' => ['pagu' => 0, 'realisasi' => 0],
            'kategori' => [],
            'tren' => [],
            'status' => (object) [],
            'pengaduan' => ['rincian' => (object) [], 'total' => 0, 'tingkat_selesai' => 0],
        ]);
    }
}
