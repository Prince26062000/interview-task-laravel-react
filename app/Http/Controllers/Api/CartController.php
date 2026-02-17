<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CartItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CartController extends Controller
{
    /**
     * Get the session ID from the request.
     */
    private function getSessionId(Request $request): string
    {
        return $request->header('X-Session-Id', $request->ip());
    }

    /**
     * Get all cart items for the current session.
     */
    public function index(Request $request): JsonResponse
    {
        $sessionId = $this->getSessionId($request);

        $items = CartItem::with('product')
            ->where('session_id', $sessionId)
            ->get();

        $total = $items->sum(function ($item) {
            return $item->quantity * $item->product->price;
        });

        return response()->json([
            'items' => $items,
            'total' => round($total, 2),
            'count' => $items->sum('quantity'),
        ]);
    }

    /**
     * Add a product to the cart.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'integer|min:1|max:99',
        ]);

        $sessionId = $this->getSessionId($request);

        // If the product already exists in cart, increment quantity
        $cartItem = CartItem::where('session_id', $sessionId)
            ->where('product_id', $validated['product_id'])
            ->first();

        if ($cartItem) {
            $cartItem->quantity += $validated['quantity'] ?? 1;
            $cartItem->save();
        } else {
            $cartItem = CartItem::create([
                'session_id' => $sessionId,
                'product_id' => $validated['product_id'],
                'quantity' => $validated['quantity'] ?? 1,
            ]);
        }

        $count = CartItem::where('session_id', $sessionId)->sum('quantity');

        return response()->json([
            'message' => 'Product added to cart!',
            'item' => $cartItem->load('product'),
            'count' => $count,
        ], 201);
    }

    /**
     * Update cart item quantity.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1|max:99',
        ]);

        $sessionId = $this->getSessionId($request);

        $cartItem = CartItem::where('session_id', $sessionId)
            ->findOrFail($id);

        $cartItem->update(['quantity' => $validated['quantity']]);

        return response()->json([
            'message' => 'Cart updated!',
            'item' => $cartItem->load('product'),
        ]);
    }

    /**
     * Remove item from cart.
     */
    public function destroy(Request $request, int $id): JsonResponse
    {
        $sessionId = $this->getSessionId($request);

        $cartItem = CartItem::where('session_id', $sessionId)
            ->findOrFail($id);

        $cartItem->delete();

        $count = CartItem::where('session_id', $sessionId)->sum('quantity');

        return response()->json([
            'message' => 'Item removed from cart!',
            'count' => $count,
        ]);
    }
}
