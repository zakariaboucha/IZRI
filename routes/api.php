<?php

use App\Http\Controllers\UserController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\AdminSettingsController;
use App\Models\Product;
use App\Models\Order;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;

Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();
});

// Public routes (no auth required)
Route::post('/login', [App\Http\Controllers\Auth\AuthenticatedSessionController::class, 'store']);
Route::post('/logout', [App\Http\Controllers\Auth\AuthenticatedSessionController::class, 'destroy'])->middleware('auth:sanctum');

Route::middleware(['auth:sanctum'])->group(function () {
    // Profile routes
    Route::put('/user', [ProfileController::class, 'update']);
    Route::put('/user/password', [ProfileController::class, 'changePassword']);
    Route::post('/user/photo', [ProfileController::class, 'uploadPhoto']);

    // Notifications
    Route::get('/notifications', [NotificationController::class,'index']);
    Route::post('/notifications/read/{id}', [NotificationController::class,'markAsRead']);
    Route::post('/notifications/read-all', [NotificationController::class,'markAll']);
    Route::delete('/notifications/{id}', [NotificationController::class,'destroy']);

    // Admin routes
    Route::prefix('admin')->group(function () {
        Route::get('/dashboard', function() {
            $user = auth()->user();
            if(!$user || $user->role !== 'admin'){
                return response()->json(['message'=>'Unauthorized'],403);
            }
            return response()->json(['user' => $user]);
        });
        
        // Admin Settings
        Route::get('/settings', [AdminSettingsController::class, 'index']);
        Route::put('/settings', [AdminSettingsController::class, 'update']);
        Route::post('/test-email', [AdminSettingsController::class, 'testEmail']);
        Route::post('/backup', [AdminSettingsController::class, 'createBackup']);
        
        // Orders management
        Route::get('/orders', [OrderController::class, 'adminIndex']); 
        Route::patch('/orders/{order}/status', [OrderController::class, 'updateStatus']);
        
        // Users management
        Route::get('/users', [UserController::class, 'adminIndex']);
        Route::patch('/users/{user}/role', [UserController::class, 'updateRole']);
        Route::patch('/users/{user}/status', [UserController::class, 'updateStatus']);
    });

    // Products (anyone can view)
    Route::get('/products',[ProductController::class,'index']);
    Route::get('/products/{id}',[ProductController::class,'show']);

    // Order routes (authenticated users)
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/orders/{order}', [OrderController::class, 'show']);
});



Route::middleware('auth:sanctum')->get('/admin/dashboard', function() {
    $user = auth()->user();

    if(!$user || $user->role !== 'admin'){
        return response()->json(['message'=>'Unauthorized'],403);
    }

    $monthlyRevenue = Order::select(
        DB::raw('MONTH(created_at) as month'),
        DB::raw('SUM(total_price) as revenue')
    )
    ->groupBy('month')
    ->orderBy('month')
    ->get();

    return response()->json([
        'stats' => [
            'products' => Product::count(),
            'orders'   => Order::count(),
            'users'    => User::count(),
            'revenue'  => Order::sum('total_price'),
            'growth'   => 12.5 // مؤقتاً static
        ],
        'monthlyRevenue' => $monthlyRevenue
    ]);
});
Route::middleware('auth:sanctum')->group(function () {

    Route::get('/notifications', [NotificationController::class,'index']);

    Route::post('/notifications/read/{id}', [NotificationController::class,'markAsRead']);

    Route::post('/notifications/read-all', [NotificationController::class,'markAll']);

    Route::delete('/notifications/{id}', [NotificationController::class,'destroy']);

});

// Products routes
Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/products', [ProductController::class, 'index']); // موجود
    Route::post('/products', [ProductController::class, 'store']); // ✅ هذا اللي خاص
    Route::put('/products/{product}', [ProductController::class, 'update']);
    Route::delete('/products/{product}', [ProductController::class, 'destroy']);
});