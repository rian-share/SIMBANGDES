<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => fn () => $request->user()?->only(['id', 'nama_lengkap', 'username', 'email', 'role']),
            ],
            // Lonceng & overlay notifikasi panel: jumlah belum dibaca + 15 terbaru.
            'notifikasi' => fn () => $request->user() ? [
                'belum_dibaca' => $request->user()->unreadNotifications()->count(),
                'daftar' => $request->user()->notifications()->latest()->limit(15)->get()->map(fn ($n) => [
                    'id' => $n->id,
                    'tipe' => $n->data['tipe'] ?? null,
                    'judul' => $n->data['judul'] ?? '',
                    'pesan' => $n->data['pesan'] ?? '',
                    'dibaca' => $n->read_at !== null,
                    'waktu' => $n->created_at->toIso8601String(),
                ]),
            ] : null,
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'warning' => fn () => $request->session()->get('warning'),
                'ticket_code' => fn () => $request->session()->get('ticket_code'),
            ],
        ];
    }
}
