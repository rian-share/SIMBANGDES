<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class TransparansiController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Public/Transparansi', [
            'total' => ['pagu' => 0, 'realisasi' => 0, 'sisa' => 0],
            'rincian' => [],
        ]);
    }
}
