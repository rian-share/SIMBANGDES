<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class DashboardAdminController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'kpi' => ['totalUser' => 0, 'userAktif' => 0, 'sesiBerjalan' => 0],
            'loginHarian' => [],
            'userPerRole' => [],
            'logTerbaru' => [],
        ]);
    }
}
