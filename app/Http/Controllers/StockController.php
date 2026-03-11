<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class StockController extends Controller
{
    /**
     * Get all products with stock information
     */
    public function index(Request $request)
    {
        $user = auth()->user();
        if(!$user || $user->role !== 'admin'){
            return response()->json(['message'=>'Unauthorized'],403);
        }

        $query = Product::with('category');

        // Search functionality
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Pagination
        $perPage = $request->get('per_page', 10);
        $products = $query->orderBy('name')->paginate($perPage);

        return response()->json($products);
    }

    /**
     * Get low stock products
     */
    public function lowStock(Request $request)
    {
        $user = auth()->user();
        if(!$user || $user->role !== 'admin'){
            return response()->json(['message'=>'Unauthorized'],403);
        }

        $products = Product::with('category')
            ->whereRaw('stock <= low_stock_limit')
            ->orderBy('stock', 'asc')
            ->get();

        return response()->json($products);
    }

    /**
     * Update product stock
     */
    public function updateStock(Request $request, $id)
    {
        $user = auth()->user();
        if(!$user || $user->role !== 'admin'){
            return response()->json(['message'=>'Unauthorized'],403);
        }

        $request->validate([
            'stock' => 'required|integer|min:0'
        ]);

        $product = Product::findOrFail($id);
        $oldStock = $product->stock;
        $newStock = $request->stock;

        // Update the stock
        $product->stock = $newStock;
        $product->save();
        $product->checkStockLevel();

        // Create stock movement record (you'll need to create this table)
        $this->createStockMovement($product, $oldStock, $newStock, 'adjustment', $user);

        return response()->json([
            'message' => 'Stock updated successfully',
            'product' => $product
        ]);
    }

    /**
     * Get stock movements
     */
    public function movements(Request $request)
    {
        $user = auth()->user();
        if(!$user || $user->role !== 'admin'){
            return response()->json(['message'=>'Unauthorized'],403);
        }

        // Sample mock data for testing
        $movements = [
            [
                'id' => 1,
                'product_name' => 'Laptop Dell XPS 15',
                'product_id' => 1,
                'type' => 'sale',
                'quantity' => -2,
                'old_stock' => 15,
                'new_stock' => 13,
                'user_name' => 'Admin User',
                'created_at' => '2026-03-08T10:30:00Z',
                'notes' => 'Sale to customer'
            ],
            [
                'id' => 2,
                'product_name' => 'iPhone 14 Pro',
                'product_id' => 2,
                'type' => 'purchase',
                'quantity' => 25,
                'old_stock' => 8,
                'new_stock' => 33,
                'user_name' => 'Admin User',
                'created_at' => '2026-03-08T09:15:00Z',
                'notes' => 'New stock arrival'
            ],
            [
                'id' => 3,
                'product_name' => 'Samsung Monitor 27"',
                'product_id' => 3,
                'type' => 'adjustment',
                'quantity' => -1,
                'old_stock' => 12,
                'new_stock' => 11,
                'user_name' => 'Admin User',
                'created_at' => '2026-03-08T08:45:00Z',
                'notes' => 'Damaged item removed'
            ],
            [
                'id' => 4,
                'product_name' => 'MacBook Air M2',
                'product_id' => 4,
                'type' => 'sale',
                'quantity' => -1,
                'old_stock' => 7,
                'new_stock' => 6,
                'user_name' => 'Admin User',
                'created_at' => '2026-03-07T16:20:00Z',
                'notes' => 'Online order'
            ],
            [
                'id' => 5,
                'product_name' => 'iPad Air',
                'product_id' => 5,
                'type' => 'return',
                'quantity' => 1,
                'old_stock' => 4,
                'new_stock' => 5,
                'user_name' => 'Admin User',
                'created_at' => '2026-03-07T14:10:00Z',
                'notes' => 'Customer return'
            ]
        ];

        // Apply search filter
        if ($request->has('search') && $request->search) {
            $search = strtolower($request->search);
            $movements = array_filter($movements, function($movement) use ($search) {
                return strpos(strtolower($movement['product_name']), $search) !== false ||
                       strpos(strtolower($movement['user_name']), $search) !== false ||
                       strpos(strtolower($movement['notes']), $search) !== false;
            });
        }

        // Apply type filter
        if ($request->has('type') && $request->type && $request->type !== 'all') {
            $movements = array_filter($movements, function($movement) use ($request) {
                return $movement['type'] === $request->type;
            });
        }

        // Apply date range filter
        if ($request->has('start_date') && $request->start_date) {
            $startDate = $request->start_date;
            $movements = array_filter($movements, function($movement) use ($startDate) {
                return $movement['created_at'] >= $startDate;
            });
        }

        if ($request->has('end_date') && $request->end_date) {
            $endDate = $request->end_date;
            $movements = array_filter($movements, function($movement) use ($endDate) {
                return $movement['created_at'] <= $endDate;
            });
        }

        // Re-index array after filtering
        $movements = array_values($movements);

        // Mock pagination
        $perPage = 10;
        $currentPage = $request->get('page', 1);
        $total = count($movements);
        $lastPage = ceil($total / $perPage);
        
        $offset = ($currentPage - 1) * $perPage;
        $paginatedMovements = array_slice($movements, $offset, $perPage);

        return response()->json([
            'data' => $paginatedMovements,
            'current_page' => (int)$currentPage,
            'last_page' => $lastPage,
            'per_page' => $perPage,
            'total' => $total
        ]);
    }

    /**
     * Create stock movement record
     */
    private function createStockMovement($product, $oldStock, $newStock, $type, $user)
    {
        // This will be implemented when we create the stock_movements table
        // For now, we'll just log it
        \Log::info("Stock movement: Product {$product->name}, from {$oldStock} to {$newStock}, type: {$type}, user: {$user->name}");
    }
}
