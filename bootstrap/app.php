<?php

use App\Http\Middleware\HandleAppearance;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Middleware\HandleCors;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->encryptCookies(except: ['appearance', 'sidebar_state']);

        $middleware->redirectTo(
            guests: '/login',
            users: '/',
        );

        $middleware->web(append: [
            HandleAppearance::class,
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);

        // Mobile API middleware - ensures sessions/cookies do not bleed into token-based API
        $middleware->api(prepend: [
            HandleCors::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => ($request->is('api/*') || $request->expectsJson()) && ! $request->header('X-Inertia'),
        );

        $exceptions->render(function (Throwable $e, Request $request) {
            if (($request->is('api/*') || $request->expectsJson()) && ! $request->header('X-Inertia')) {
                $status = 500;
                $message = $e->getMessage() ?: 'Kutilmagan ichki server xatoligi yuz berdi.';
                $errors = [];

                if ($e instanceof ValidationException) {
                    $status = 422;
                    $message = 'Validatsiya xatoligi yuz berdi.';
                    $errors = $e->errors();
                } elseif ($e instanceof AuthenticationException) {
                    $status = 401;
                    $message = 'Avtorizatsiyadan oʻtilmagan yoki token yaroqsiz.';
                } elseif ($e instanceof NotFoundHttpException) {
                    $status = 404;
                    $message = 'Soʻralgan API resurs topilmadi.';
                } elseif ($e instanceof AccessDeniedHttpException || $e instanceof AuthorizationException) {
                    $status = 403;
                    $message = 'Ushbu amalni bajarish uchun sizda ruxsat yoʻq.';
                } elseif ($e instanceof HttpExceptionInterface) {
                    $status = $e->getStatusCode();
                    $message = $e->getMessage() ?: 'Xatolik yuz berdi.';
                } elseif ($e instanceof QueryException) {
                    $status = 500;
                    $message = app()->hasDebugModeEnabled() ? $e->getMessage() : 'Maʼlumotlar bazasi amali bajarilishida xatolik yuz berdi.';
                }

                return response()->json([
                    'success' => false,
                    'message' => $message,
                    'errors' => $errors,
                ], $status);
            }
        });
    })->create();
