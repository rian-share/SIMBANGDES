<?php

namespace App\Http\Controllers\Pemdes;

use App\Http\Controllers\Controller;
use App\Models\Proyek;
use App\Models\TransaksiPengeluaran;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class AnggaranController extends Controller
{
    public function show(Proyek $proyek): Response
    {
        return Inertia::render('Pemdes/Anggaran/Show', [
            'proyek' => ['id' => $proyek->id, 'nama_proyek' => '', 'status_proyek' => null],
            'anggaran' => ['tahun_anggaran' => '', 'sumber_dana' => '', 'pagu_anggaran' => 0, 'total_realisasi' => 0, 'sisa_anggaran' => 0, 'persentase_serapan' => 0],
            'transaksi' => [],
            'komponen' => [],
            'rencana' => ['baris' => [], 'total' => ['rencana' => 0, 'realisasi' => 0, 'selisih' => 0]],
            'sumberDana' => [],
        ]);
    }

    public function update(Proyek $proyek): RedirectResponse
    {
        return back();
    }

    public function storeTransaksi(Proyek $proyek): RedirectResponse
    {
        return back();
    }

    public function updateTransaksi(TransaksiPengeluaran $transaksi): RedirectResponse
    {
        return back();
    }

    public function destroyTransaksi(TransaksiPengeluaran $transaksi): RedirectResponse
    {
        return back();
    }
}
