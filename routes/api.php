<?php

use App\Http\Controllers\AdminAppointmentController;
use App\Http\Controllers\AdminTestController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\TestController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductAttributeController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\AdminSettingsController;
use App\Http\Controllers\StockController;
use App\Http\Controllers\CouponController;
use App\Http\Controllers\NotificationSettingController;
use App\Http\Controllers\OfferController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\ContactController;
use App\Models\Product;
use App\Models\Order;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();
});

// Public routes (no auth required) - Products and Categories can be viewed by anyone
Route::get('/products',[ProductController::class,'index']);
Route::get('/products/featured',[ProductController::class,'featured']);
Route::get('/products/bestsellers',[ProductController::class,'bestsellers']);
Route::get('/products/{id}',[ProductController::class,'show']);
Route::get('/products/{id}/related',[ProductController::class,'relatedProducts']);
Route::get('/products/{product}/reviews', [ReviewController::class, 'index']);
Route::get('/categories',[CategoryController::class,'index']);
Route::get('/categories/{id}',[CategoryController::class,'show']);
Route::get('/settings/public', [AdminSettingsController::class, 'publicSettings']);
Route::post('/contact/submit', [ContactController::class, 'submit']);
Route::get('/orders/{order}', [OrderController::class, 'show']);
Route::get('/attributes/{type}', [ProductAttributeController::class, 'index']);
Route::post('/newsletter/subscribe', [\App\Http\Controllers\NewsletterController::class, 'subscribe'])->middleware('throttle:5,1');

Route::post('/login', [App\Http\Controllers\Auth\AuthenticatedSessionController::class, 'store']);
Route::post('/logout', [App\Http\Controllers\Auth\AuthenticatedSessionController::class, 'destroy'])->middleware('auth:sanctum');

Route::middleware(['auth:sanctum'])->group(function () {
    // Profile routes
    Route::put('/user', [ProfileController::class, 'update']);
    Route::put('/user/password', [ProfileController::class, 'changePassword']);
    Route::post('/user/photo', [ProfileController::class, 'uploadPhoto']);
    Route::get('/user/dashboard-stats', [ProfileController::class, 'getDashboardStats']);

    // Notification preference settings
    Route::get('/notification-settings', [NotificationSettingController::class, 'show']);
    Route::put('/notification-settings', [NotificationSettingController::class, 'update']);

    // Cart routes
    Route::get('/cart', [App\Http\Controllers\CartController::class, 'index']);
    Route::post('/cart/items', [App\Http\Controllers\CartController::class, 'addItem']);
    Route::put('/cart/items/{product}', [App\Http\Controllers\CartController::class, 'updateItem']);
    Route::delete('/cart/items/{product}', [App\Http\Controllers\CartController::class, 'removeItem']);
    Route::delete('/cart', [App\Http\Controllers\CartController::class, 'clearCart']);
    Route::post('/cart/merge', [App\Http\Controllers\CartController::class, 'mergeCart']);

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

        // Coupons management (admin only)
        Route::get('/coupons', [CouponController::class, 'index']);
        Route::post('/coupons', [CouponController::class, 'store']);
        Route::get('/coupons/{coupon}', [CouponController::class, 'show']);
        Route::put('/coupons/{coupon}', [CouponController::class, 'update']);
        Route::delete('/coupons/{coupon}', [CouponController::class, 'destroy']);
    });

    // Order routes (authenticated users)
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders', [OrderController::class, 'index']);

    // Reviews routes (authenticated users)
    Route::post('/products/{product}/reviews', [ReviewController::class, 'store']);

    // Coupon routes (authenticated users)
    Route::post('/coupons/validate', [CouponController::class, 'validateCoupon']);
    Route::post('/coupons/apply', [CouponController::class, 'applyCoupon']);
    Route::get('/coupons/user', [CouponController::class, 'userCoupons']);
});


// Admin Dashboard chart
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

// Notifications routes
Route::middleware('auth:sanctum')->group(function () {

    Route::get('/notifications', [NotificationController::class,'index']);

    Route::post('/notifications/read/{id}', [NotificationController::class,'markAsRead']);

    Route::post('/notifications/read-all', [NotificationController::class,'markAll']);

    Route::delete('/notifications/{id}', [NotificationController::class,'destroy']);
    Route::get('/user-appointments', [AppointmentController::class, 'getUserAppointments']);
    Route::patch('/user-appointments/{id}/cancel', [AppointmentController::class, 'userCancelAppointment']);
    Route::delete('/user-appointments/{id}', [AppointmentController::class, 'userDeleteAppointment']);
});

// Guest order route
Route::post('/orders/guest', [OrderController::class, 'storeGuest']);

// Products routes (admin only for management)
Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('/products', [ProductController::class, 'store']); // ✅ هذا اللي خاص
    Route::put('/products/{product}', [ProductController::class, 'update']);
    Route::delete('/products/{product}', [ProductController::class, 'destroy']);
    Route::patch('/products/{product}/toggle-featured', [ProductController::class, 'toggleFeatured']);
});

// Categories routes (admin only)
Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('/categories', [CategoryController::class, 'store']);
    Route::put('/categories/{category}', [CategoryController::class, 'update']);
    Route::delete('/categories/{category}', [CategoryController::class, 'destroy']);
    
    // Product Attributes routes (admin only)
    Route::get('/admin/attributes/{type}', [ProductAttributeController::class, 'index']);
    Route::post('/admin/attributes/{type}', [ProductAttributeController::class, 'store']);
    Route::put('/admin/attributes/{type}/{id}', [ProductAttributeController::class, 'update']);
    Route::delete('/admin/attributes/{type}/{id}', [ProductAttributeController::class, 'destroy']);
});

// Stock management routes (admin only)
Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/stock', [StockController::class, 'index']);
    Route::get('/stock/low', [StockController::class, 'lowStock']);
    Route::put('/stock/{id}', [StockController::class, 'updateStock']);
    Route::get('/stock/movements', [StockController::class, 'movements']);
});

// Admin Appointements routes 
Route::middleware('auth:sanctum')->prefix('admin')->group(function(){

Route::get('/appointments', [AdminAppointmentController::class,'index']);
Route::patch('/appointments/{id}/status', [AdminAppointmentController::class,'updateStatus']);

});

// Admin Test Routes 
Route::middleware(['auth:sanctum'])->prefix('admin')->group(function(){

Route::get('/tests', [AdminTestController::class,'index']);

Route::patch('/tests/{id}/status', [AdminTestController::class,'updateStatus']);

Route::delete('/tests/{id}', [AdminTestController::class,'destroy']);

});

// Test Routes (temporary for seeding)
Route::get('/create-sample-tests', [TestController::class,'createSampleTests']);



// Appointment routes
Route::get('/appointments/booked-slots', [AppointmentController::class, 'getBookedSlots']);
Route::post('/appointments', [AppointmentController::class, 'store']);

// Appointment routes (Admin specific routes, moved out of the main auth group)
Route::get('/admin/appointments', [AppointmentController::class, 'index']);
Route::patch('/admin/appointments/{id}/status', [AppointmentController::class, 'updateStatus']);
Route::delete('/admin/appointments/{id}', [AppointmentController::class, 'destroy']);
Route::get('/create-sample-appointments', [AppointmentController::class, 'createSampleAppointments']);

// Test route to trigger notification
// Route::get('/test-notification', function() {
//     // Check if we have admin users
//     $adminUsers = \App\Models\User::where('role', 'admin')->get();
//     $allUsers = \App\Models\User::all();
//     $tests = \App\Models\Test::all();
    
//     $data = [
//         'admin_users_count' => $adminUsers->count(),
//         'all_users_count' => $allUsers->count(),
//         'tests_count' => $tests->count(),
//         'admin_users' => $adminUsers->pluck('id', 'name'),
//         'first_test' => $tests->first(),
//     ];
    
//     // Try to send notification if we have data
//     if ($adminUsers->count() > 0 && $tests->count() > 0) {
//         $admin = $adminUsers->first();
//         $test = $tests->first();
        
//         try {
//             $admin->notify(new \App\Notifications\NewTestNotification($test, $test->user));
//             $data['notification_sent'] = true;
//             $data['message'] = 'Test notification sent successfully!';
//         } catch (\Exception $e) {
//             $data['notification_sent'] = false;
//             $data['error'] = $e->getMessage();
//         }
//     } else {
//         $data['notification_sent'] = false;
//         $data['message'] = 'No admin users or tests found';
//     }
    
//     return response()->json($data);
// });


// ─────────────────────────────────────────────────────────────
// Offers routes
// ─────────────────────────────────────────────────────────────

// Public: list currently active offers
Route::get('/offers', [OfferController::class, 'index']);

// Admin: full offer management
Route::middleware(['auth:sanctum'])->prefix('admin')->group(function () {
    Route::get('/offers',            [OfferController::class, 'adminIndex']);
    Route::post('/offers',           [OfferController::class, 'store']);
    Route::put('/offers/{offer}',    [OfferController::class, 'update']);
    Route::delete('/offers/{offer}', [OfferController::class, 'destroy']);
});
