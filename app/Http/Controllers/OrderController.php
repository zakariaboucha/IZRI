<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\Product;
use App\Models\OrderStatusLog;
use App\Models\Coupon;
use App\Services\CouponService;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    protected CouponService $couponService;

    public function __construct(CouponService $couponService)
    {
        $this->couponService = $couponService;
    }

    public function adminIndex() {
    // Check if user is admin
    if(auth()->user()->role !== 'admin'){
        return response()->json(['message' => 'Unauthorized'], 403);
    }
    
    $orders = Order::with('orderItems.product', 'user')->get();
    return response()->json(['success' => true, 'orders' => $orders]);
}
    public function store(Request $request)
    {
        $validated = $request->validate([
            'products' => 'required|array|min:1',
            'products.*.id' => 'required|exists:products,id',
            'products.*.quantity' => 'required|integer|min:1',
            'products.*.color' => 'nullable|string',
            'products.*.size' => 'nullable|string',
            'products.*.lens_type' => 'nullable|string',
            'products.*.lens_extra_price' => 'nullable|numeric',
            'coupon_code' => 'nullable|string',
            'name' => 'required|string',
            'email' => 'required|email',
            'phone' => 'required|string',
            'address' => 'required|string',
            'city' => 'required|string',
            'order_notes' => 'nullable|string'
        ]);

        return DB::transaction(function () use ($validated, $request) {
            $subTotal = 0;
            $discount = 0;
            $couponId = null;

            $order = Order::create([
                'user_id' => $request->user()->id,
                'name' => $validated['name'],
                'email' => $validated['email'],
                'phone' => $validated['phone'],
                'address' => $validated['address'],
                'city' => $validated['city'],
                'order_notes' => $validated['order_notes'] ?? null,
                'sub_total' => 0,
                'discount' => 0,
                'total_price' => 0,
                'status' => 'pending'
            ]);

            foreach ($validated['products'] as $item) {
                $product = Product::lockForUpdate()->find($item['id']);

                if ($product->stock < $item['quantity']) {
                    abort(400, "Insufficient stock for {$product->name}");
                }

                $lensExtra = isset($item['lens_extra_price']) ? floatval($item['lens_extra_price']) : 0;
                $unitPrice = floatval($product->price) + $lensExtra;
                $itemSubtotal = $unitPrice * $item['quantity'];
                $subTotal += $itemSubtotal;

                $order->orderItems()->create([
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'price' => $product->price,
                    'color' => $item['color'] ?? null,
                    'size' => $item['size'] ?? null,
                    'lens_type' => $item['lens_type'] ?? null,
                    'lens_extra_price' => $lensExtra
                ]);

                $product->decrement('stock', $item['quantity']);
                $product->incrementSalesCount($item['quantity']);
                $product->refresh();
                $product->checkStockLevel();
            }

            // Apply coupon if provided
            if (!empty($validated['coupon_code'])) {
                try {
                    $couponResult = $this->couponService->applyCoupon(
                        $validated['coupon_code'],
                        $subTotal,
                        $request->user()->id
                    );
                    
                    $discount = $couponResult['discount'];
                    $couponId = $couponResult['coupon']->id;
                } catch (\Exception $e) {
                    abort(400, 'Invalid coupon: ' . $e->getMessage());
                }
            }

            $totalPrice = $subTotal - $discount;

            $order->update([
                'sub_total' => $subTotal,
                'discount' => $discount,
                'coupon_id' => $couponId,
                'total_price' => $totalPrice
            ]);

            $admins = User::where('role', '=', 'admin')->get();

            foreach($admins as $admin){
            $admin->notify(new \App\Notifications\NewOrderNotification($order));
            }
            return response()->json([
                'success' => true,
                'order' => $order->load('orderItems.product', 'coupon')
            ], 201);
        });
    }

    // ✅ Guest Order
    public function storeGuest(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'email' => 'required|email',
            'phone' => 'required|string',
            'address' => 'required|string',
            'city' => 'required|string',
            'order_notes' => 'nullable|string',
            'products' => 'required|array|min:1',
            'products.*.id' => 'required|exists:products,id',
            'products.*.quantity' => 'required|integer|min:1',
            'products.*.color' => 'nullable|string',
            'products.*.size' => 'nullable|string',
            'products.*.lens_type' => 'nullable|string',
            'products.*.lens_extra_price' => 'nullable|numeric',
            'coupon_code' => 'nullable|string'
        ]);

        return DB::transaction(function () use ($validated) {

            $subTotal = 0;
            $discount = 0;

            $order = Order::create([
                'user_id' => null,
                'name' => $validated['name'],
                'email' => $validated['email'],
                'phone' => $validated['phone'],
                'address' => $validated['address'],
                'city' => $validated['city'],
                'order_notes' => $validated['order_notes'] ?? null,
                'total_price' => 0,
                'status' => 'pending'
            ]);

            foreach ($validated['products'] as $item) {
                $product = Product::lockForUpdate()->find($item['id']);

                if ($product->stock < $item['quantity']) {
                    abort(400, "Insufficient stock for {$product->name}");
                }

                $lensExtra = isset($item['lens_extra_price']) ? floatval($item['lens_extra_price']) : 0;
                $unitPrice = floatval($product->price) + $lensExtra;
                $itemSubtotal = $unitPrice * $item['quantity'];
                $subTotal += $itemSubtotal;

                $order->orderItems()->create([
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'price' => $product->price,
                    'color' => $item['color'] ?? null,
                    'size' => $item['size'] ?? null,
                    'lens_type' => $item['lens_type'] ?? null,
                    'lens_extra_price' => $lensExtra
                ]);

                $product->decrement('stock', $item['quantity']);
                $product->incrementSalesCount($item['quantity']);
                $product->refresh();
                $product->checkStockLevel();
            }

            $order->update(['total_price' => $subTotal, 'sub_total' => $subTotal]);

            return response()->json([
                'success' => true,
                'order' => $order->load('orderItems.product')
            ], 201);
        });
    }

    // ✅ List Auth User Orders
    public function index(Request $request)
    {
        $orders = $request->user()->orders()->with('orderItems.product')->get();

        return response()->json([
            'success' => true,
            'orders' => $orders
        ]);
    }

    // ✅ Show Single Order
    public function show(Request $request, $id)
    {
        $order = Order::with('orderItems.product')->findOrFail($id);
        $user = \Illuminate\Support\Facades\Auth::guard('sanctum')->user();

        // If order belongs to a user
        if ($order->user_id) {
            // Must be authenticated to see a private order
            if (!$user) {
                return response()->json(['success' => false, 'message' => 'Unauthorized. Please login.'], 401);
            }
            // Must be the owner or an admin
            if ($user->role !== 'admin' && $order->user_id !== $user->id) {
                return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
            }
        }

        // Guest orders (null user_id) are accessible without personal auth 
        // in this implementation, though usually would require email verification.

        return response()->json(['success' => true, 'order' => $order]);
    }

    // Admin: Change Status / Cancel
    public function updateStatus(Request $request, $orderId)
    {
        // Check if user is admin
        if(auth()->user()->role !== 'admin'){
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
        }
        
        $order = Order::findOrFail($orderId);
        $user = $request->user();
        $old = $order->status;

        $status = $request->input('status'); // direct status: 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'canceled'
        
        // Validate status
        $validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'canceled'];
        if (!in_array($status, $validStatuses)) {
            return response()->json(['success' => false, 'message' => 'Invalid status'], 400);
        }

        $order->update(['status' => $status]);
        
        $admins = User::where('role', 'admin')->get();
        foreach($admins as $admin) {
            $admin->notify(new \App\Notifications\AdminOrderStatusUpdatedNotification($order, $old, $user));
        }

        // Notify the customer (only if they are NOT an admin to avoid duplicate notifications)
        if ($order->user && $order->user->role !== 'admin') {
            $order->user->notify(new \App\Notifications\OrderStatusUpdatedNotification($order));
        }
        
        // Audit log
        OrderStatusLog::create([
            'order_id' => $order->id,
            'user_id' => $user->id,
            'old_status' => $old,
            'new_status' => $order->status
        ]);

        return response()->json([
            'success' => true,
            'status' => $order->status
        ]);
    }
}