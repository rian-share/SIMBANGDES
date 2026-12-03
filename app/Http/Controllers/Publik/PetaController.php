<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class PetaController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Public/Peta', ['proyek' => []]);
    }
}
