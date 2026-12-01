<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class NotifikasiController extends Controller
{
    /**
     * Tandai satu notifikasi milik pengguna sebagai dibaca, lalu buka halaman tujuannya.
     */
    public function baca(Request $request, string $id): RedirectResponse
    {
        $notifikasi = $request->user()->notifications()->findOrFail($id);
        $notifikasi->markAsRead();

        // Tujuan hanya path internal ('/...', bukan '//host'): data dibuat server, tetap dijaga dari open redirect.
        $tujuan = $notifikasi->data['url'] ?? null;

        return is_string($tujuan) && Str::startsWith($tujuan, '/') && ! Str::startsWith($tujuan, '//')
            ? redirect()->to($tujuan)
            : redirect()->route($request->user()->role.'.dashboard');
    }

    public function bacaSemua(Request $request): RedirectResponse
    {
        $request->user()->unreadNotifications()->update(['read_at' => now()]);

        return back();
    }
}
