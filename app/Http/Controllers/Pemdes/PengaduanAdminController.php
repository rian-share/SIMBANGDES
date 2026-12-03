<?php

namespace App\Http\Controllers\Pemdes;

use App\Http\Controllers\Controller;
use App\Models\PengaduanMasyarakat;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class PengaduanAdminController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Pemdes/Pengaduan/Index', [
            'pengaduan' => new LengthAwarePaginator([], 0, 10),
            'filter' => $request->only('status'),
        ]);
    }

    public function show(PengaduanMasyarakat $pengaduan): Response
    {
        return Inertia::render('Pemdes/Pengaduan/Show', [
            'pengaduan' => ['id' => $pengaduan->id, 'kode_tiket' => '', 'status_pengaduan' => 'Menunggu'],
        ]);
    }

    public function update(PengaduanMasyarakat $pengaduan): RedirectResponse
    {
        return back();
    }
}
