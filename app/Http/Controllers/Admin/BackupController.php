<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class BackupController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Backup/Index', ['berkas' => []]);
    }

    public function store(): RedirectResponse
    {
        return back();
    }

    public function download(string $berkas): RedirectResponse
    {
        return back();
    }
}
