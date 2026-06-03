<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CartController extends Controller
{
    public function index(Request $request)
    {
        try {
            $items = Cart::query()
                ->with('product')
                ->where('user_id', $request->user()->id)
                ->get()
                ->map(fn (Cart $cart) => [
                    'id' => $cart->product_id,
                    'title' => $cart->product->title,
                    'author' => $cart->product->author,
                    'price' => (float) $cart->product->price,
                    'cover_url' => $cart->product->cover_url,
                    'inventory' => $cart->product->inventory,
                    'quantity' => $cart->quantity,
                ]);

            return response()->json($items);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Failed to retrieve cart items.'], 500);
        }
    }

    public function sync(Request $request)
    {
        $data = $request->validate([
            'items' => 'present|array',
            'items.*.product_id' => 'required|integer|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1|max:999',
        ], [
            'items.*.product_id.exists' => 'One or more products do not exist.',
            'items.*.quantity.max' => 'Maximum quantity per item is 999.',
        ]);

        $userId = $request->user()->id;

        try {
            DB::transaction(function () use ($data, $userId) {
                Cart::query()->where('user_id', $userId)->delete();

                foreach ($data['items'] as $item) {
                    $product = Product::findOrFail($item['product_id']);
                    $quantity = min((int) $item['quantity'], $product->inventory);

                    if ($quantity < 1) {
                        continue;
                    }

                    Cart::create([
                        'user_id' => $userId,
                        'product_id' => $product->id,
                        'quantity' => $quantity,
                    ]);
                }
            });

            return $this->index($request);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Failed to sync cart items.'], 500);
        }
    }

    public function destroy(Request $request)
    {
        try {
            Cart::query()->where('user_id', $request->user()->id)->delete();
            return response()->json(['message' => 'Cart cleared successfully.']);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Failed to clear cart.'], 500);
        }
    }
}
