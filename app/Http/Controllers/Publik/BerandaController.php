<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class BerandaController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Public/Home', [
            'statistik' => ['total' => 0, 'berjalan' => 0, 'selesai' => 0, 'terlambat' => 0],
            'anggaran' => ['pagu' => 0, 'realisasi' => 0, 'sisa' => 0],
            'berita' => [],
            'terbaru' => [],
        ]);
    }
}
