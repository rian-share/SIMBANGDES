<?php

namespace App\Http\Controllers\Pemdes;

use App\Http\Controllers\Controller;
use App\Models\Proyek;
use App\Models\RabKomponen;
use Illuminate\Http\RedirectResponse;

class RabKomponenController extends Controller
{
    public function store(Proyek $proyek): RedirectResponse
    {
        return back();
    }

    public function update(RabKomponen $komponen): RedirectResponse
    {
        return back();
    }

    public function destroy(RabKomponen $komponen): RedirectResponse
    {
        return back();
    }
}
