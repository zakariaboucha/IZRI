<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\Product;
use App\Models\OrderStatusLog;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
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
            'products.*.quantity' => 'required|integer|min:1'
        ]);

        return DB::transaction(function () use ($validated, $request) {

            $total = 0;

            $order = Order::create([
                'user_id' => $request->user()->id,
                'total_price' => 0,
                'status' => 'pending'
            ]);

            foreach ($validated['products'] as $item) {
                $product = Product::lockForUpdate()->find($item['id']);

                if ($product->stock < $item['quantity']) {
                    abort(400, "Insufficient stock for {$product->name}");
                }

                $subtotal = $product->price * $item['quantity'];
                $total += $subtotal;

                $order->orderItems()->create([
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'price' => $product->price
                ]);

                $product->decrement('stock', $item['quantity']);
            }

            $order->update(['total_price' => $total]);
            $admins = User::where('role', '=', 'admin')->get();

            foreach($admins as $admin){
            $admin->notify(new \App\Notifications\NewOrderNotification($order));
            }
            return response()->json([
                'success' => true,
                'order' => $order->load('items.product')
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
            'products' => 'required|array|min:1',
            'products.*.id' => 'required|exists:products,id',
            'products.*.quantity' => 'required|integer|min:1'
        ]);

        return DB::transaction(function () use ($validated) {

            $total = 0;

            $order = Order::create([
                'user_id' => null,
                'name' => $validated['name'],
                'email' => $validated['email'],
                'phone' => $validated['phone'],
                'total_price' => 0,
                'status' => 'pending'
            ]);

            foreach ($validated['products'] as $item) {
                $product = Product::lockForUpdate()->find($item['id']);

                if ($product->stock < $item['quantity']) {
                    abort(400, "Insufficient stock for {$product->name}");
                }

                $subtotal = $product->price * $item['quantity'];
                $total += $subtotal;

                $order->orderItems()->create([
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'price' => $product->price
                ]);

                $product->decrement('stock', $item['quantity']);
            }

            $order->update(['total_price' => $total]);

            return response()->json([
                'success' => true,
                'order' => $order->load('items.product')
            ], 201);
        });
    }

    // ✅ List Auth User Orders
    public function index(Request $request)
    {
        $orders = $request->user()->orders()->with('items.product')->get();

        return response()->json([
            'success' => true,
            'orders' => $orders
        ]);
    }

    // ✅ Show Single Order
    public function show(Request $request, $id)
    {
        $order = Order::with('items.product')->findOrFail($id);

        if ($order->user_id && $order->user_id !== $request->user()->id) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
        }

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
        foreach($admins as $admin){
        $admin->notify(new \App\Notifications\OrderStatusUpdatedNotification($order));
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