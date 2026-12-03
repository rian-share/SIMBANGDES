<?php

namespace App\Http\Controllers\Pemdes;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class KeuanganController extends Controller
{
    public function anggaran(): Response
    {
        return Inertia::render('Pemdes/Keuangan/Anggaran', [
            'anggaran' => new LengthAwarePaginator([], 0, 10),
            'ringkasan' => ['pagu' => 0, 'realisasi' => 0, 'sisa' => 0],
        ]);
    }

    public function pengeluaran(Request $request): Response
    {
        return Inertia::render('Pemdes/Keuangan/Pengeluaran', [
            'transaksi' => new LengthAwarePaginator([], 0, 15),
            'filter' => $request->only('proyek', 'komponen', 'dari', 'sampai'),
            'proyekPilihan' => [],
            'namaKomponen' => [],
        ]);
    }

    public function rencanaRealisasi(Request $request): Response
    {
        return Inertia::render('Pemdes/Keuangan/RencanaRealisasi', [
            'data' => ['baris' => [], 'total' => ['rencana' => 0, 'realisasi' => 0, 'selisih' => 0]],
            'proyekPilihan' => [],
            'filter' => $request->only('proyek'),
        ]);
    }
}
