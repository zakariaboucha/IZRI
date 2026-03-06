<?php

use App\Http\Controllers\OrderController;
use Illuminate\Support\Facades\Route;
use Laravel\Socialite\Facades\Socialite;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
Route::get('/', function (){
    return ['Laravel' => app()->version()];
});


Route::get('/auth/google', function () {
    return Socialite::driver('google')->stateless()->redirect();
});

Route::get('/auth/google/callback', function () {
    $googleUser = Socialite::driver('google')->stateless()->user();

    $user = User::updateOrCreate(
        ['email' => $googleUser->getEmail()],
        [
            'name' => $googleUser->getName(),
            'password' => bcrypt('oauth_login'),
        ]
    );

    Auth::login($user);

    return redirect('http://localhost:5173/oauth-success');
});

Route::get('/auth/facebook', function () {
    return Socialite::driver('facebook')->stateless()->redirect();
});

Route::get('/auth/facebook/callback', function () {
    $facebookUser = Socialite::driver('facebook')->stateless()->user();

    $user = User::updateOrCreate(
        ['email' => $facebookUser->getEmail()],
        [
            'name' => $facebookUser->getName(),
            'password' => bcrypt('oauth_login'),
        ]
    );

    Auth::login($user);

    return redirect('http://localhost:5173/oauth-success');
});
Route::get('/test-token', function() {
    $user = User::find(1);
    return $user->createToken('API Token')->plainTextToken;
});

require __DIR__.'/auth.php';
