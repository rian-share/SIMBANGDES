<?php

namespace App\Http\Controllers\Pemdes;

use App\Http\Controllers\Controller;
use App\Models\LaporanProgres;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class VerifikasiLaporanController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Pemdes/Laporan/Index', [
            'laporan' => new LengthAwarePaginator([], 0, 10),
            'filter' => $request->only('status'),
        ]);
    }

    public function approve(LaporanProgres $laporan): RedirectResponse
    {
        return back();
    }

    public function reject(LaporanProgres $laporan): RedirectResponse
    {
        return back();
    }
}
