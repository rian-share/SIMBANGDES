<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class AuditTrailController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Admin/Audit/Index', [
            'log' => new LengthAwarePaginator([], 0, 20),
            'filter' => $request->only('q', 'jenis', 'dari', 'sampai'),
        ]);
    }
}
