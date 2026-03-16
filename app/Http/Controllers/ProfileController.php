<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use App\Models\Order;
use App\Models\Appointment;
use App\Models\Test;

class ProfileController extends Controller
{
    // 🔹 Edit Name & Email
    public function update(Request $request)
    {
        $user = Auth::user();

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
        ]);

        $user->update($validated);

        return response()->json($user, 200);
    }

    // 🔹 Get Dashboard Stats
    public function getDashboardStats()
    {
        $user = Auth::user();

        $stats = [
            'total_orders' => Order::where('user_id', $user->id)->count(),
            'total_spent' => (float) Order::where('user_id', $user->id)->sum('total_price'),
            'upcoming_appointments' => Appointment::where('user_id', $user->id)
                ->where('date', '>=', now()->toDateString())
                ->where('status', '!=', 'canceled')
                ->count(),
            'tests_taken' => Test::where('user_id', $user->id)->count(),
        ];

        $recentOrders = Order::where('user_id', $user->id)
            ->latest()
            ->take(5)
            ->get();

        // Spending History (Last 7 months)
        $spendingHistory = Order::where('user_id', $user->id)
            ->select(
                DB::raw('SUM(total_price) as total'),
                DB::raw("DATE_FORMAT(created_at, '%b') as month"),
                DB::raw("YEAR(created_at) as year"),
                DB::raw("MONTH(created_at) as month_num")
            )
            ->where('created_at', '>=', now()->subMonths(6)->startOfMonth())
            ->groupBy('year', 'month_num', 'month')
            ->orderBy('year', 'asc')
            ->orderBy('month_num', 'asc')
            ->get();

        return response()->json([
            'stats' => $stats,
            'recent_orders' => $recentOrders,
            'spending_history' => $spendingHistory
        ]);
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
        
        // Explicitly get the user model to ensure save() works correctly
        $user = \App\Models\User::find(Auth::id());
        $user->update(['photo' => $path]);

        return response()->json($user, 200);
    }
}