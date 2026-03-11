<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use App\Models\Category;

class ProductController extends Controller
{
    // List products
    public function index(Request $request){ 

        $query = Product::query();

        if ($search = $request->query('search')) {
            $query->where('name', 'like', "%$search%");
        }

        $products = $query->with('category')->orderBy('id', 'desc')->paginate(10);
        
        // Add full image URLs to each product
        $products->getCollection()->transform(function ($product) {
            $product->image = $product->image ? asset('storage/' . $product->image) : null;
            return $product;
        });
        
        return response()->json($products);    }

    // Show single product
    public function show($id){
        $product = Product::findOrFail($id);
        $product->image = $product->image ? asset('storage/' . $product->image) : null;
        return response()->json(['success'=>true,'product'=>$product]);
    }

    // Create product (admin)
    public function store(Request $request){
        $validated = $request->validate([
            'name'=>'required|string',
            'price'=>'required|numeric|min:0',
            'description'=>'required|string',
            'stock'=>'required|integer|min:0',
            'low_stock_limit'=>'required|integer|min:0',
            'category_id'=>'required|exists:categories,id',
            'image'=>'nullable|image|max:2048',
            'featured'=>'boolean',
            'sales_count'=>'integer|min:0'
        ]);
        
        // Handle image upload
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
            $validated['image'] = $path;
        }
        
        $product = Product::create($validated);
        $product->load('category');
        
        // Add full image URL to response
        $product->image = $product->image ? asset('storage/' . $product->image) : null;
        
        return response()->json(['success'=>true,'product'=>$product],201);
    }

    // Update product (admin)
    public function update(Request $request, Product $product)
{
    $request->validate([
        'name' => 'required|string|max:255',
        'price' => 'required|numeric',
        'description' => 'nullable|string',
        'stock' => 'required|integer',
        'low_stock_limit' => 'required|integer|min:0',
        'category_id' => 'required|exists:categories,id',
        'image' => 'nullable|image|max:2048',
        'featured' => 'boolean',
        'sales_count' => 'integer|min:0',
    ]);

    $product->name = $request->name;
    $product->price = $request->price;
    $product->description = $request->description;
    $product->stock = $request->stock;
    $product->low_stock_limit = $request->low_stock_limit;
    $product->category_id = $request->category_id;
    $product->featured = $request->has('featured') ? $request->featured : $product->featured;

    if ($request->hasFile('image')) {
        $path = $request->file('image')->store('products', 'public');
        $product->image = $path;
    }

    $product->save();
    $product->load('category');

    // Add full image URL to response
    $product->image = $product->image ? asset('storage/' . $product->image) : null;

    return response()->json(['message' => 'Product updated', 'product' => $product]);
}

    // Delete product (admin)
    public function destroy($id){
        $product = Product::findOrFail($id);
        $product->delete();
        return response()->json(['success'=>true,'message'=>'Product deleted successfully']);
    }

    // Toggle featured status
    public function toggleFeatured(Product $product)
    {
        $product->featured = !$product->featured;
        $product->save();
        
        return response()->json([
            'success' => true,
            'message' => $product->featured ? 'Product marked as featured' : 'Product removed from featured',
            'featured' => $product->featured
        ]);
    }

    // Get featured products
    public function featured()
    {
        $products = Product::featured()->with('category')->limit(8)->get();
        
        // Add full image URLs to each product
        $products->transform(function ($product) {
            $product->image = $product->image ? asset('storage/' . $product->image) : null;
            return $product;
        });
        
        return response()->json($products);
    }

    // Get bestsellers products
    public function bestsellers()
    {
        $products = Product::bestsellers()->with('category')->limit(8)->get();
        
        // If no products have sales, return products with highest stock as fallback
        if ($products->isEmpty()) {
            $products = Product::with('category')->orderBy('stock', 'desc')->limit(8)->get();
        }
        
        // Add full image URLs to each product
        $products->transform(function ($product) {
            $product->image = $product->image ? asset('storage/' . $product->image) : null;
            return $product;
        });
        
        return response()->json($products);
    }
}