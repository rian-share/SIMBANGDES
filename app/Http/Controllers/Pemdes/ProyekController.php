<?php

namespace App\Http\Controllers\Pemdes;

use App\Http\Controllers\Controller;
use App\Models\Proyek;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class ProyekController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Pemdes/Proyek/Index', [
            'proyek' => new LengthAwarePaginator([], 0, 10),
            'filter' => $request->only('status', 'q'),
        ]);
    }

    public function show(Proyek $proyek): Response
    {
        return Inertia::render('Pemdes/Proyek/Show', [
            'proyek' => ['id' => $proyek->id, 'nama_proyek' => '', 'progres_aktual' => 0, 'target_progres' => 0],
            'anggaran' => ['pagu_anggaran' => 0, 'total_realisasi' => 0, 'sisa_anggaran' => 0, 'persentase_serapan' => 0],
            'rencana' => ['baris' => [], 'total' => ['rencana' => 0, 'realisasi' => 0, 'selisih' => 0]],
            'transaksi' => [],
            'laporan' => [],
            'foto' => [],
            'riwayat' => [],
            'risiko' => ['level' => null, 'target_berjalan' => 0, 'deviasi' => 0],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Pemdes/Proyek/Form', $this->dataForm());
    }

    public function store(): RedirectResponse
    {
        return back();
    }

    public function edit(Proyek $proyek): Response
    {
        return Inertia::render('Pemdes/Proyek/Form', $this->dataForm());
    }

    public function update(Proyek $proyek): RedirectResponse
    {
        return back();
    }

    public function destroy(Proyek $proyek): RedirectResponse
    {
        return back();
    }

    /** @return array{pelaksana: list<mixed>, opsi: array{kategori: list<string>, sumberDana: list<string>}} */
    private function dataForm(): array
    {
        return ['pelaksana' => [], 'opsi' => ['kategori' => [], 'sumberDana' => []]];
    }
}
