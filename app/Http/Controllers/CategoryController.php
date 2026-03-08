<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;

class CategoryController extends Controller
{
    // List all categories
    public function index()
    {
        $categories = Category::orderBy('name')->get();
        return response()->json($categories);
    }

    // Show single category
    public function show($id)
    {
        $category = Category::findOrFail($id);
        return response()->json(['success'=>true,'category'=>$category]);
    }

    // Create category (admin)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'=>'required|string|max:255|unique:categories,name',
            'description'=>'nullable|string'
        ]);
        
        $category = Category::create($validated);
        
        return response()->json(['success'=>true,'category'=>$category],201);
    }

    // Update category (admin)
    public function update(Request $request, Category $category)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:categories,name,'.$category->id,
            'description' => 'nullable|string',
        ]);

        $category->name = $request->name;
        $category->description = $request->description;
        $category->save();

        return response()->json(['message' => 'Category updated', 'category' => $category]);
    }

    // Delete category (admin)
    public function destroy($id)
    {
        $category = Category::findOrFail($id);
        $category->delete();
        return response()->json(['success'=>true,'message'=>'Category deleted successfully']);
    }
}
