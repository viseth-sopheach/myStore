<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::query()->orderByDesc('featured')->orderBy('title');

        if ($search = $request->string('search')->toString()) {
            $query->where(function ($builder) use ($search) {
                $builder
                    ->where('title', 'like', "%{$search}%")
                    ->orWhere('author', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%");
            });
        }

        if ($category = $request->string('category')->toString()) {
            $query->where('category', $category);
        }

        if ($request->boolean('featured')) {
            $query->where('featured', true);
        }

        return response()->json([
            'products' => $query->get(),
            'categories' => Product::query()->select('category')->distinct()->orderBy('category')->pluck('category'),
        ]);
    }

    public function show(Product $product)
    {
        return response()->json($product);
    }

    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'title' => 'required|string|max:255|unique:products,title',
            'author' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'price' => 'required|numeric|min:0.01',
            'inventory' => 'required|integer|min:0',
            'cover_url' => 'nullable|url|max:2048',
            'description' => 'required|string|min:10',
            'featured' => 'sometimes|boolean',
            'published_year' => 'nullable|integer|min:0|max:9999',
        ], [
            'title.unique' => 'A product with this title already exists.',
            'price.min' => 'Price must be greater than zero.',
            'description.min' => 'Description must be at least 10 characters long.',
        ]);

        $validatedData['slug'] = Str::slug($validatedData['title']).'-'.Str::lower(Str::random(6));
        $product = Product::create($validatedData);

        return response()->json($product, 201);
    }

    public function update(Request $request, Product $product)
    {
        $validatedData = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255', Rule::unique('products', 'title')->ignore($product->id)],
            'author' => 'sometimes|required|string|max:255',
            'category' => 'sometimes|required|string|max:255',
            'price' => 'sometimes|required|numeric|min:0.01',
            'inventory' => 'sometimes|required|integer|min:0',
            'cover_url' => 'nullable|url|max:2048',
            'description' => 'sometimes|required|string|min:10',
            'featured' => 'sometimes|boolean',
            'published_year' => 'nullable|integer|min:0|max:9999',
        ], [
            'title.unique' => 'A product with this title already exists.',
            'price.min' => 'Price must be greater than zero.',
            'description.min' => 'Description must be at least 10 characters long.',
        ]);

        if (array_key_exists('title', $validatedData) && $validatedData['title'] !== $product->title) {
            $validatedData['slug'] = Str::slug($validatedData['title']).'-'.Str::lower(Str::random(6));
        }

        $product->update($validatedData);

        return response()->json($product, 200);
    }

    public function destroy(Product $product)
    {
        $product->delete();

        return response()->json(['message' => 'Product deleted successfully']);
    }
}
