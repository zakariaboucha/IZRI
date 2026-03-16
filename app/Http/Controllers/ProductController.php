<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use App\Models\Category;

class ProductController extends Controller
{
    // List products
    public function index(Request $request)
    { 
        $query = Product::query();

        if ($search = $request->query('search')) {
            $query->where('name', 'like', "%$search%");
        }

        if ($categoryIds = $request->query('categories')) {
            $ids = array_filter(explode(',', $categoryIds));
            if (!empty($ids)) {
                $query->whereIn('category_id', $ids);
            }
        }

        if ($frameTypes = $request->query('frame_types')) {
            $ids = array_filter(explode(',', $frameTypes));
            if (!empty($ids)) {
                $query->whereIn('frame_type_id', $ids);
            }
        }

        if ($genders = $request->query('gender')) {
            $values = array_filter(explode(',', $genders));
            if (!empty($values)) {
                $query->whereIn('gender', $values);
            }
        }

        if ($colors = $request->query('colors')) {
            $ids = array_filter(explode(',', $colors));
            if (!empty($ids)) {
                $query->whereHas('frameColors', function($q) use ($ids) {
                    $q->whereIn('frame_colors.id', $ids);
                });
            }
        }

        // Include category and review aggregates (average rating + count)
        $products = $query
            ->with(['category', 'frameType', 'frameColors', 'frameSizes', 'lensTypes', 'frameMaterial', 'lensMaterial'])
            ->withAvg('reviews', 'rating')
            ->withCount('reviews')
            ->orderBy('id', 'desc')
            ->paginate(12);
        
        // Add full image URLs to each product
        $products->getCollection()->transform(function ($product) {
            $product->image = $product->image ? asset('storage/' . $product->image) : null;
            return $product;
        });
        
        return response()->json($products);
    }

    // Show single product
    public function show($id)
    {
        $product = Product::with(['category', 'frameType', 'frameColors', 'frameSizes', 'lensTypes', 'frameMaterial', 'lensMaterial'])
            ->withAvg('reviews', 'rating')
            ->withCount('reviews')
            ->findOrFail($id);

        $product->image = $product->image ? asset('storage/' . $product->image) : null;

        return response()->json(['success' => true, 'product' => $product]);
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
            'sales_count'=>'integer|min:0',
            'frame_width'=>'nullable|integer|min:0',
            'bridge_width'=>'nullable|integer|min:0',
            'temple_length'=>'nullable|integer|min:0',
            'lens_material_id'=>'nullable|exists:lens_materials,id',
            'frame_material_id'=>'nullable|exists:frame_materials,id',
            'gender'=>'nullable|in:Men,Women,Unisex',
            'frame_type_id'=>'nullable|exists:frame_types,id',
            'frame_colors'=>'nullable|array',
            'frame_colors.*'=>'exists:frame_colors,id',
            'frame_sizes'=>'nullable|array',
            'frame_sizes.*'=>'exists:frame_sizes,id',
            'lens_types'=>'nullable|array',
            'lens_types.*.id'=>'required_with:lens_types|exists:lens_types,id',
            'lens_types.*.price'=>'nullable|numeric|min:0',
        ]);
        
        // Handle image upload
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
            $validated['image'] = $path;
        }
        
        $product = Product::create($validated);

        if ($request->has('frame_colors')) {
            $product->frameColors()->sync($request->frame_colors);
        }
        if ($request->has('frame_sizes')) {
            $product->frameSizes()->sync($request->frame_sizes);
        }
        if ($request->has('lens_types')) {
            $lensTypesSync = [];
            foreach ($request->lens_types as $lt) {
                if(isset($lt['id'])) {
                    $lensTypesSync[$lt['id']] = ['price' => $lt['price'] ?? 0];
                }
            }
            $product->lensTypes()->sync($lensTypesSync);
        }

        $product->load(['category', 'frameType', 'frameColors', 'frameSizes', 'lensTypes', 'frameMaterial', 'lensMaterial']);
        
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
        'frame_width'=>'nullable|integer|min:0',
        'bridge_width'=>'nullable|integer|min:0',
        'temple_length'=>'nullable|integer|min:0',
        'lens_material_id'=>'nullable|exists:lens_materials,id',
        'frame_material_id'=>'nullable|exists:frame_materials,id',
        'gender'=>'nullable|in:Men,Women,Unisex',
        'frame_type_id'=>'nullable|exists:frame_types,id',
        'frame_colors'=>'nullable|array',
        'frame_colors.*'=>'exists:frame_colors,id',
        'frame_sizes'=>'nullable|array',
        'frame_sizes.*'=>'exists:frame_sizes,id',
        'lens_types'=>'nullable|array',
        'lens_types.*.id'=>'required_with:lens_types|exists:lens_types,id',
        'lens_types.*.price'=>'nullable|numeric|min:0',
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

    $product->frame_width = $request->frame_width;
    $product->bridge_width = $request->bridge_width;
    $product->temple_length = $request->temple_length;
    $product->lens_material_id = $request->lens_material_id;
    $product->frame_material_id = $request->frame_material_id;
    $product->gender = $request->gender ?? $product->gender;
    $product->frame_type_id = $request->frame_type_id;

    $product->save();

    if ($request->has('frame_colors')) {
        $product->frameColors()->sync($request->frame_colors);
    }
    if ($request->has('frame_sizes')) {
        $product->frameSizes()->sync($request->frame_sizes);
    }
    if ($request->has('lens_types')) {
        $lensTypesSync = [];
        foreach ($request->lens_types as $lt) {
            if(isset($lt['id'])) {
                $lensTypesSync[$lt['id']] = ['price' => $lt['price'] ?? 0];
            }
        }
        $product->lensTypes()->sync($lensTypesSync);
    }

    $product->load(['category', 'frameType', 'frameColors', 'frameSizes', 'lensTypes', 'frameMaterial', 'lensMaterial']);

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
        $products = Product::featured()
            ->with('category')
            ->withAvg('reviews', 'rating')
            ->withCount('reviews')
            ->limit(8)
            ->get();
        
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
        $products = Product::bestsellers()
            ->with('category')
            ->withAvg('reviews', 'rating')
            ->withCount('reviews')
            ->limit(8)
            ->get();
        
        // If no products have sales, return products with highest stock as fallback
        if ($products->isEmpty()) {
            $products = Product::with('category')
                ->withAvg('reviews', 'rating')
                ->withCount('reviews')
                ->orderBy('stock', 'desc')
                ->limit(8)
                ->get();
        }
        
        // Add full image URLs to each product
        $products->transform(function ($product) {
            $product->image = $product->image ? asset('storage/' . $product->image) : null;
            return $product;
        });
        
        return response()->json($products);
    }

    // Related products by category
    public function relatedProducts($id)
    {
        $product = Product::findOrFail($id);

        $related = Product::where('category_id', $product->category_id)
            ->where('id', '!=', $id)
            ->with('category')
            ->withAvg('reviews', 'rating')
            ->withCount('reviews')
            ->take(4)
            ->get();

        $related->transform(function ($item) {
            $item->image = $item->image ? asset('storage/' . $item->image) : null;
            return $item;
        });

        return response()->json($related);
    }
}