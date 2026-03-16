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
                    'cart_item_id' => $item->id,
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
                    'color' => $item->color,
                    'size' => $item->size,
                    'lens_type' => $item->lens_type,
                    'lens_extra_price' => $item->lens_extra_price,
                ];
            })
        ]);
    }

    // Add item to cart
    public function addItem(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
            'color' => 'nullable|string',
            'size' => 'nullable|string',
            'lens_type' => 'nullable|string',
            'lens_extra_price' => 'nullable|numeric'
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
        
        $existingItem = $cart->items()
            ->where('product_id', $request->product_id)
            ->where('color', $request->color)
            ->where('size', $request->size)
            ->where('lens_type', $request->lens_type)
            ->first();

        if ($existingItem) {
            // Update quantity if item exists with same options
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
                'quantity' => $request->quantity,
                'color' => $request->color,
                'size' => $request->size,
                'lens_type' => $request->lens_type,
                'lens_extra_price' => $request->lens_extra_price ?? 0
            ]);
        }

        return response()->json([
            'message' => 'Item added to cart successfully'
        ]);
    }

    // Update item quantity
    public function updateItem(Request $request, $cartItemId)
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

        $cartItem = $cart->items()->where('id', $cartItemId)->first();

        if (!$cartItem) {
            return response()->json([
                'message' => 'Item not found in cart'
            ], 404);
        }

        if ($cartItem->product->stock < $request->quantity) {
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
    public function removeItem($cartItemId)
    {
        $user = Auth::user();
        $cart = $user->cart;

        if (!$cart) {
            return response()->json([
                'message' => 'Cart not found'
            ], 404);
        }

        $cartItem = $cart->items()->where('id', $cartItemId)->first();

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
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.color' => 'nullable|string',
            'items.*.size' => 'nullable|string',
            'items.*.lens_type' => 'nullable|string',
            'items.*.lens_extra_price' => 'nullable|numeric'
        ]);

        $user = Auth::user();
        $cart = $user->cart ?? $user->cart()->create();

        foreach ($request->items as $guestItem) {
            $product = Product::findOrFail($guestItem['id']);

            // Check if product is in stock
            if ($product->stock < $guestItem['quantity']) {
                continue; // Skip items with insufficient stock
            }

            $existingItem = $cart->items()
                ->where('product_id', $guestItem['id'])
                ->where('color', $guestItem['color'] ?? null)
                ->where('size', $guestItem['size'] ?? null)
                ->where('lens_type', $guestItem['lens_type'] ?? null)
                ->first();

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
                    'quantity' => $guestItem['quantity'],
                    'color' => $guestItem['color'] ?? null,
                    'size' => $guestItem['size'] ?? null,
                    'lens_type' => $guestItem['lens_type'] ?? null,
                    'lens_extra_price' => $guestItem['lens_extra_price'] ?? 0
                ]);
            }
        }

        return response()->json([
            'message' => 'Cart merged successfully',
            'items' => $cart->items()->with('product')->get()->map(function ($item) {
                return [
                    'id' => $item->product->id,
                    'cart_item_id' => $item->id,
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
                    'color' => $item->color,
                    'size' => $item->size,
                    'lens_type' => $item->lens_type,
                    'lens_extra_price' => $item->lens_extra_price,
                ];
            })
        ]);
    }
}
