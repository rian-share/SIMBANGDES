<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PengaduanPublikController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Public/Pengaduan/Create', [
            'proyek' => [],
            'captchaSrc' => captcha_src(),
        ]);
    }

    public function store(): RedirectResponse
    {
        return back();
    }

    public function cek(): Response
    {
        return Inertia::render('Public/Pengaduan/Cek', ['kode' => '', 'hasil' => null]);
    }
}
