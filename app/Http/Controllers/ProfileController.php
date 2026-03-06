<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class ProfileController extends Controller
{
    // 🔹 Edit Name & Email
    public function update(Request $request)
    {
        $user = Auth::user();

        // validation صحيح
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
        ]);

        // update user safely
        $user->update($validated);

        return response()->json($user, 200);
    }

    // 🔹 Change Password
    public function changePassword(Request $request)
    {   
        $request->validate([
            'current' => 'required',
            'new' => 'required|min:8|confirmed',
        ]);

        $user = Auth::user();

        if (!Hash::check($request->current, $user->password)) {
            return response()->json(['message' => 'Current password is wrong'], 422);
        }

        $user->password = Hash::make($request->new);
        $user->save();

        return response()->json(['message' => 'Password changed'], 200);
    }

    // 🔹 Upload Profile Photo
    public function uploadPhoto(Request $request)
    {
        $request->validate([
            'photo' => 'required|image|max:2048',
        ]);

        $user = Auth::user();

        // create storage link if not exists
        if (!\Storage::exists('public/profile')) {
            \Storage::makeDirectory('public/profile');
        }

        $path = $request->file('photo')->store('profile', 'public');

        $user->photo = $path;
        $user->save();

        return response()->json($user, 200);
    }
}