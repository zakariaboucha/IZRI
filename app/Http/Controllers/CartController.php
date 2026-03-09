<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Product;
use App\Models\Cart;
use App\Models\CartItem;

class CartController extends Controller
{
    // Get user's cart
    public function index()
    {
        $user = Auth::user();
        $cart = $user->cart ?? $user->cart()->create();
        
        return response()->json([
            'items' => $cart->items()->with('product')->get()->map(function ($item) {
                return [
                    'id' => $item->product->id,
                    'name' => $item->product->name,
                    'price' => $item->product->price,
                    'discountPrice' => $item->product->discount_price,
                    'image' => $item->product->image,
                    'quantity' => $item->quantity,
                    'stock' => $item->product->stock,
                    'rating' => $item->product->rating,
                    'gender' => $item->product->gender,
                    'frameType' => $item->product->frame_type,
                    'category' => $item->product->category,
                ];
            })
        ]);
    }

    // Add item to cart
    public function addItem(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1'
        ]);

        $user = Auth::user();
        $product = Product::findOrFail($request->product_id);

        // Check if product is in stock
        if ($product->stock < $request->quantity) {
            return response()->json([
                'message' => 'Not enough stock available'
            ], 400);
        }

        $cart = $user->cart ?? $user->cart()->create();
        
        $existingItem = $cart->items()->where('product_id', $request->product_id)->first();

        if ($existingItem) {
            // Update quantity if item exists
            $newQuantity = $existingItem->quantity + $request->quantity;
            
            if ($product->stock < $newQuantity) {
                return response()->json([
                    'message' => 'Not enough stock available'
                ], 400);
            }

            $existingItem->update(['quantity' => $newQuantity]);
        } else {
            // Create new cart item
            $cart->items()->create([
                'product_id' => $request->product_id,
                'quantity' => $request->quantity
            ]);
        }

        return response()->json([
            'message' => 'Item added to cart successfully'
        ]);
    }

    // Update item quantity
    public function updateItem(Request $request, $productId)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1'
        ]);

        $user = Auth::user();
        $cart = $user->cart;

        if (!$cart) {
            return response()->json([
                'message' => 'Cart not found'
            ], 404);
        }

        $cartItem = $cart->items()->where('product_id', $productId)->first();

        if (!$cartItem) {
            return response()->json([
                'message' => 'Item not found in cart'
            ], 404);
        }

        $product = Product::findOrFail($productId);

        if ($product->stock < $request->quantity) {
            return response()->json([
                'message' => 'Not enough stock available'
            ], 400);
        }

        $cartItem->update(['quantity' => $request->quantity]);

        return response()->json([
            'message' => 'Cart item updated successfully'
        ]);
    }

    // Remove item from cart
    public function removeItem($productId)
    {
        $user = Auth::user();
        $cart = $user->cart;

        if (!$cart) {
            return response()->json([
                'message' => 'Cart not found'
            ], 404);
        }

        $cartItem = $cart->items()->where('product_id', $productId)->first();

        if (!$cartItem) {
            return response()->json([
                'message' => 'Item not found in cart'
            ], 404);
        }

        $cartItem->delete();

        return response()->json([
            'message' => 'Item removed from cart successfully'
        ]);
    }

    // Clear cart
    public function clearCart()
    {
        $user = Auth::user();
        $cart = $user->cart;

        if ($cart) {
            $cart->items()->delete();
        }

        return response()->json([
            'message' => 'Cart cleared successfully'
        ]);
    }

    // Merge guest cart with user cart
    public function mergeCart(Request $request)
    {
        $request->validate([
            'items' => 'required|array',
            'items.*.id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1'
        ]);

        $user = Auth::user();
        $cart = $user->cart ?? $user->cart()->create();

        foreach ($request->items as $guestItem) {
            $product = Product::findOrFail($guestItem['id']);

            // Check if product is in stock
            if ($product->stock < $guestItem['quantity']) {
                continue; // Skip items with insufficient stock
            }

            $existingItem = $cart->items()->where('product_id', $guestItem['id'])->first();

            if ($existingItem) {
                // Merge quantities
                $newQuantity = $existingItem->quantity + $guestItem['quantity'];
                
                if ($product->stock >= $newQuantity) {
                    $existingItem->update(['quantity' => $newQuantity]);
                }
            } else {
                // Add new item
                $cart->items()->create([
                    'product_id' => $guestItem['id'],
                    'quantity' => $guestItem['quantity']
                ]);
            }
        }

        return response()->json([
            'message' => 'Cart merged successfully',
            'items' => $cart->items()->with('product')->get()->map(function ($item) {
                return [
                    'id' => $item->product->id,
                    'name' => $item->product->name,
                    'price' => $item->product->price,
                    'discountPrice' => $item->product->discount_price,
                    'image' => $item->product->image,
                    'quantity' => $item->quantity,
                    'stock' => $item->product->stock,
                    'rating' => $item->product->rating,
                    'gender' => $item->product->gender,
                    'frameType' => $item->product->frame_type,
                    'category' => $item->product->category,
                ];
            })
        ]);
    }
}
