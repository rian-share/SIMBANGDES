<?php

use App\Http\Middleware\CheckActiveUser;
use App\Http\Middleware\CheckRole;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'role' => CheckRole::class,
            'active' => CheckActiveUser::class,
        ]);
        $middleware->redirectUsersTo(fn (Request $request) => route($request->user()->role.'.dashboard'));
        $middleware->web(append: [
            HandleInertiaRequests::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        // Kirim form via Inertia yang kena 419/429: tampilkan toast, bukan halaman error mentah di modal.
        // Hanya non-GET: back() ke URL GET yang juga ter-throttle akan berputar terus.
        $exceptions->respond(function (Response $response, Throwable $e, Request $request) {
            if ($request->header('X-Inertia') && ! $request->isMethod('GET') && in_array($response->getStatusCode(), [419, 429], true)) {
                return back()->with('error', $response->getStatusCode() === 419
                    ? 'Sesi Anda kedaluwarsa. Silakan coba lagi.'
                    : 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.');
            }

            return $response;
        });
    })->create();
