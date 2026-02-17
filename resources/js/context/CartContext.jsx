import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const CartContext = createContext();

// Generate or retrieve a session ID for cart tracking
const getSessionId = () => {
    let sessionId = localStorage.getItem('cart_session_id');
    if (!sessionId) {
        sessionId = 'sess_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
        localStorage.setItem('cart_session_id', sessionId);
    }
    return sessionId;
};

export function CartProvider({ children }) {
    const [cartCount, setCartCount] = useState(0);
    const [cartItems, setCartItems] = useState([]);
    const [cartTotal, setCartTotal] = useState(0);
    const [loading, setLoading] = useState(false);

    const sessionId = getSessionId();

    const fetchCart = useCallback(async () => {
        try {
            setLoading(true);
            const response = await axios.get('/api/cart', {
                headers: { 'X-Session-Id': sessionId },
            });
            setCartItems(response.data.items);
            setCartTotal(response.data.total);
            setCartCount(response.data.count);
        } catch (error) {
            console.error('Failed to fetch cart:', error);
        } finally {
            setLoading(false);
        }
    }, [sessionId]);

    const addToCart = async (productId, quantity = 1) => {
        try {
            const response = await axios.post('/api/cart', {
                product_id: productId,
                quantity,
            }, {
                headers: { 'X-Session-Id': sessionId },
            });
            setCartCount(response.data.count);
            return response.data;
        } catch (error) {
            console.error('Failed to add to cart:', error);
            throw error;
        }
    };

    const updateCartItem = async (itemId, quantity) => {
        try {
            await axios.put(`/api/cart/${itemId}`, { quantity }, {
                headers: { 'X-Session-Id': sessionId },
            });
            await fetchCart();
        } catch (error) {
            console.error('Failed to update cart:', error);
            throw error;
        }
    };

    const removeFromCart = async (itemId) => {
        try {
            const response = await axios.delete(`/api/cart/${itemId}`, {
                headers: { 'X-Session-Id': sessionId },
            });
            setCartCount(response.data.count);
            await fetchCart();
        } catch (error) {
            console.error('Failed to remove from cart:', error);
            throw error;
        }
    };

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    return (
        <CartContext.Provider value={{
            cartCount,
            cartItems,
            cartTotal,
            loading,
            addToCart,
            updateCartItem,
            removeFromCart,
            fetchCart,
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
