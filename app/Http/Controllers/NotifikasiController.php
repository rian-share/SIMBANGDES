<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;

class NotifikasiController extends Controller
{
    public function baca(string $id): RedirectResponse
    {
        return back();
    }

    public function bacaSemua(): RedirectResponse
    {
        return back();
    }
}
