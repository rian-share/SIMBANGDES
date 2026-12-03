<?php

namespace App\Http\Controllers\Pelaksana;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class DashboardPelaksanaController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Pelaksana/Dashboard', [
            'proyek' => [],
            'statusLaporan' => [],
            'perluRevisi' => [],
        ]);
    }
}
