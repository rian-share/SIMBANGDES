<?php

namespace App\Http\Controllers\Pemdes;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class MonitoringController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Pemdes/Monitoring/Index', ['proyek' => []]);
    }
}
