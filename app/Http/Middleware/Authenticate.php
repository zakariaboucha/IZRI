<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Auth\AuthenticatesUsers;

class Authenticate extends \Illuminate\Auth\Middleware\Authenticate
{
    use AuthenticatesUsers;

    /**
     * Get the path the user should be redirected to when they are not authenticated.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return string|null
     */
    protected function redirectTo($request)
    {
        if (! $request->expectsJson()) {
            return route('login');
        }
    }
}
