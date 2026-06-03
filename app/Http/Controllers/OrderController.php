<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $query = Order::with('items')->latest();

        if (! $request->user()->isAdmin()) {
            $query->where('user_id', $request->user()->id);
        }

        return response()->json($query->get());
    }

    public function store(Request $request)
    {
        if ($request->user()->isAdmin()) {
            return response()->json(['message' => 'Administrators cannot place storefront orders.'], 403);
        }

        $data = $request->validate([
            'shipping_address' => 'required|string|min:10|max:500',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|integer|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1|max:999',
        ], [
            'shipping_address.min' => 'Shipping address must be at least 10 characters.',
            'items.min' => 'Order must contain at least one item.',
            'items.*.quantity.max' => 'Maximum quantity per item is 999.',
        ]);

        $user = $request->user();

        try {
            $order = DB::transaction(function () use ($data, $user) {
                $subtotal = 0;
                $itemsForCreate = [];

                foreach ($data['items'] as $item) {
                    $product = Product::findOrFail($item['product_id']);
                    $quantity = (int) $item['quantity'];

                    if ($product->inventory < $quantity) {
                        throw ValidationException::withMessages([
                            'items' => ["Not enough stock for {$product->title}. Available: {$product->inventory}"],
                        ]);
                    }

                    $lineTotal = $quantity * (float) $product->price;
                    $subtotal += $lineTotal;

                    $itemsForCreate[] = [
                        'product' => $product,
                        'quantity' => $quantity,
                        'line_total' => $lineTotal,
                    ];
                }

                $tax = round($subtotal * 0.08, 2);
                $shipping = $subtotal >= 60 ? 0 : 6.99;
                $total = $subtotal + $tax + $shipping;

                $order = Order::create([
                    'user_id' => $user->id,
                    'customer_name' => $user->name,
                    'customer_email' => $user->email,
                    'status' => 'processing',
                    'subtotal' => $subtotal,
                    'tax' => $tax,
                    'shipping' => $shipping,
                    'total' => $total,
                    'shipping_address' => $data['shipping_address'],
                ]);

                foreach ($itemsForCreate as $item) {
                    $product = $item['product'];
                    $order->items()->create([
                        'product_id' => $product->id,
                        'title' => $product->title,
                        'unit_price' => $product->price,
                        'quantity' => $item['quantity'],
                        'line_total' => $item['line_total'],
                    ]);

                    $product->decrement('inventory', $item['quantity']);
                }

                Cart::query()->where('user_id', $user->id)->delete();

                return $order->load('items');
            });

            return response()->json($order, 201);
        } catch (ValidationException $e) {
            throw $e;
        } catch (\Exception $e) {
            return response()->json(['message' => 'Failed to create order. Please try again.'], 500);
        }
    }

    public function dashboard()
    {
        $orders = Order::with('items')->latest()->get();

        return response()->json([
            'totals' => [
                'revenue' => round((float) $orders->sum('total'), 2),
                'orders' => $orders->count(),
                'books_sold' => $orders->flatMap->items->sum('quantity'),
                'customers' => Order::query()->distinct('user_id')->count('user_id'),
            ],
            'recent_orders' => $orders->take(5)->values(),
        ]);
    }
}
