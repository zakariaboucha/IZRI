<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use App\Models\Order;
use App\Models\User;

class AdminController extends Controller
{
    // -------------------------------
    // Products
    // -------------------------------

    public function products()
    {
        
        try {
             if(auth()->user()->role !== 'admin'){
        return response()->json([
            'message' => 'Unauthorized'
        ],403);
    }
            $products = Product::all();
            return response()->json(['success' => true, 'products' => $products]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function storeProduct(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'required|string',
            'image' => 'nullable|string',
            'stock' => 'required|integer|min:0',
        ]);

        try {
            $product = Product::create($validated);
            return response()->json(['success' => true, 'product' => $product], 201);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function updateProduct(Request $request, $id)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'price' => 'sometimes|numeric|min:0',
            'description' => 'sometimes|string',
            'image' => 'nullable|string',
            'stock' => 'sometimes|integer|min:0',
        ]);

        try {
            $product = Product::findOrFail($id);
            $product->update($validated);
            return response()->json(['success' => true, 'product' => $product]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function deleteProduct($id)
    {
        try {
            $product = Product::findOrFail($id);
            $product->delete();
            return response()->json(['success' => true, 'message' => 'Product deleted']);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    // -------------------------------
    // Orders
    // -------------------------------

    public function orders()
    {
        try {
            $orders = Order::with('user')->get();
            return response()->json(['success' => true, 'orders' => $orders]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function orderDetails($id)
    {
        try {
            $order = Order::with('user', 'products')->findOrFail($id);
            return response()->json(['success' => true, 'order' => $order]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    // -------------------------------
    // Users
    // -------------------------------

    public function users()
    {
    
        try {
            
            $users = User::all();
            return response()->json(['success' => true, 'users' => $users]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }
}