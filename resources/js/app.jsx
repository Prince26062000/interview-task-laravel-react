import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import AdminProducts from './pages/admin/AdminProducts';
import AdminProductForm from './pages/admin/AdminProductForm';

export default function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
            <Navbar />
            <main className="pt-20">
                <Routes>
                    <Route path="/" element={<ProductList />} />
                    <Route path="/products/:id" element={<ProductDetail />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/admin" element={<AdminProducts />} />
                    <Route path="/admin/products/create" element={<AdminProductForm />} />
                    <Route path="/admin/products/:id/edit" element={<AdminProductForm />} />
                </Routes>
            </main>
            <footer className="border-t border-white/10 mt-20">
                <div className="max-w-7xl mx-auto px-4 py-8 text-center text-slate-400 text-sm">
                    <p>&copy; 2024 ShopEase. All rights reserved. Built with Laravel & React.</p>
                </div>
            </footer>
        </div>
    );
}
