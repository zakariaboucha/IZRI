<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

class ProductController extends Controller
{
    // List products
    public function index(Request $request){ 

        $query = Product::query();

        if ($search = $request->query('search')) {
            $query->where('name', 'like', "%$search%");
        }

        $products = $query->orderBy('id', 'desc')->paginate(10);
        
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
            'image'=>'nullable|image|max:2048'
        ]);
        
        // Handle image upload
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
            $validated['image'] = $path;
        }
        
        $product = Product::create($validated);
        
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
        'image' => 'nullable|image|max:2048',
    ]);

    $product->name = $request->name;
    $product->price = $request->price;
    $product->description = $request->description;
    $product->stock = $request->stock;

    if ($request->hasFile('image')) {
        $path = $request->file('image')->store('products', 'public');
        $product->image = $path;
    }

    $product->save();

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
}