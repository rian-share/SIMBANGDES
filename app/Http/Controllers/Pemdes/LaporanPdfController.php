<?php

namespace App\Http\Controllers\Pemdes;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;

class LaporanPdfController extends Controller
{
    public function __invoke(): RedirectResponse
    {
        return back();
    }
}
