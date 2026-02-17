import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
    const { cartItems, cartTotal, cartCount, loading, updateCartItem, removeFromCart, fetchCart } = useCart();

    useEffect(() => {
        fetchCart();
    }, []);

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="animate-pulse space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-28 bg-slate-800 rounded-2xl" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-white mb-8">
                Shopping Cart
                {cartCount > 0 && (
                    <span className="text-lg font-normal text-slate-400 ml-3">
                        ({cartCount} {cartCount === 1 ? 'item' : 'items'})
                    </span>
                )}
            </h1>

            {cartItems.length === 0 ? (
                <div className="text-center py-20 rounded-2xl bg-white/5 border border-white/10">
                    <svg className="w-20 h-20 text-slate-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                    </svg>
                    <h3 className="text-xl font-semibold text-slate-400 mb-2">Your cart is empty</h3>
                    <p className="text-slate-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-500/25"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {/* Cart Items */}
                    {cartItems.map(item => (
                        <div
                            key={item.id}
                            className="flex items-center gap-4 sm:gap-6 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-all"
                        >
                            {/* Image */}
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-slate-800 to-slate-700 overflow-hidden flex-shrink-0 border border-white/10">
                                {item.product?.image_url ? (
                                    <img src={item.product.image_url} alt={item.product.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <svg className="w-8 h-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                        </svg>
                                    </div>
                                )}
                            </div>

                            {/* Details */}
                            <div className="flex-1 min-w-0">
                                <Link
                                    to={`/products/${item.product_id}`}
                                    className="font-semibold text-white hover:text-indigo-300 transition-colors line-clamp-1"
                                >
                                    {item.product?.name}
                                </Link>
                                <p className="text-indigo-400 font-semibold mt-1">
                                    ${parseFloat(item.product?.price || 0).toFixed(2)}
                                </p>
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => item.quantity > 1 ? updateCartItem(item.id, item.quantity - 1) : removeFromCart(item.id)}
                                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                                >
                                    −
                                </button>
                                <span className="w-8 text-center font-medium text-white">{item.quantity}</span>
                                <button
                                    onClick={() => updateCartItem(item.id, item.quantity + 1)}
                                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                                >
                                    +
                                </button>
                            </div>

                            {/* Subtotal */}
                            <div className="text-right hidden sm:block">
                                <p className="font-bold text-white">
                                    ${(item.quantity * parseFloat(item.product?.price || 0)).toFixed(2)}
                                </p>
                            </div>

                            {/* Remove */}
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all"
                                title="Remove item"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    ))}

                    {/* Cart Summary */}
                    <div className="rounded-2xl bg-white/5 border border-white/10 p-6 mt-6">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-slate-400">Subtotal ({cartCount} items)</span>
                            <span className="text-xl font-bold text-white">${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                            <span className="text-slate-400">Shipping</span>
                            <span className="text-emerald-400 font-medium">Free</span>
                        </div>
                        <div className="flex items-center justify-between mb-6">
                            <span className="text-lg font-semibold text-white">Total</span>
                            <span className="text-2xl font-extrabold text-indigo-400">${cartTotal.toFixed(2)}</span>
                        </div>
                        <button className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-[0.98]">
                            Proceed to Checkout
                        </button>
                        <Link
                            to="/"
                            className="block text-center text-sm text-slate-400 hover:text-indigo-400 transition-colors mt-4"
                        >
                            ← Continue Shopping
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
