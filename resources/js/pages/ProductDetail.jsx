import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import StarRating from '../components/StarRating';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [addingToCart, setAddingToCart] = useState(false);
    const [cartMessage, setCartMessage] = useState('');

    // Review form state
    const [reviewForm, setReviewForm] = useState({ user_name: '', rating: 0, comment: '' });
    const [submittingReview, setSubmittingReview] = useState(false);
    const [reviewMessage, setReviewMessage] = useState('');

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`/api/products/${id}`);
            setProduct(response.data);
        } catch (error) {
            console.error('Failed to fetch product:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = async () => {
        try {
            setAddingToCart(true);
            await addToCart(product.id);
            setCartMessage('Added to cart!');
            setTimeout(() => setCartMessage(''), 2000);
        } catch (error) {
            setCartMessage('Failed to add to cart');
        } finally {
            setAddingToCart(false);
        }
    };

    const handleSubmitReview = async (e) => {
        e.preventDefault();
        if (reviewForm.rating === 0) {
            setReviewMessage('Please select a rating');
            return;
        }
        try {
            setSubmittingReview(true);
            await axios.post(`/api/products/${id}/reviews`, reviewForm);
            setReviewMessage('Review submitted successfully!');
            setReviewForm({ user_name: '', rating: 0, comment: '' });
            fetchProduct(); // Refresh to show new review
            setTimeout(() => setReviewMessage(''), 3000);
        } catch (error) {
            setReviewMessage('Failed to submit review');
        } finally {
            setSubmittingReview(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="animate-pulse grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="aspect-square bg-slate-800 rounded-2xl" />
                    <div className="space-y-4">
                        <div className="h-8 bg-slate-700 rounded w-3/4" />
                        <div className="h-6 bg-slate-700 rounded w-1/4" />
                        <div className="h-4 bg-slate-700 rounded w-full" />
                        <div className="h-4 bg-slate-700 rounded w-5/6" />
                        <div className="h-4 bg-slate-700 rounded w-2/3" />
                        <div className="h-12 bg-slate-700 rounded w-48 mt-8" />
                    </div>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold text-slate-400">Product not found</h2>
                <Link to="/" className="text-indigo-400 hover:text-indigo-300 mt-4 inline-block">
                    ← Back to products
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
                <Link to="/" className="hover:text-indigo-400 transition-colors">Products</Link>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-slate-300">{product.name}</span>
            </nav>

            {/* Product Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                {/* Image */}
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 overflow-hidden border border-white/10">
                    {product.image_url ? (
                        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <svg className="w-32 h-32 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="flex flex-col">
                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">{product.name}</h1>

                    <div className="flex items-center gap-3 mb-6">
                        <StarRating rating={Math.round(product.average_rating)} size="lg" />
                        <span className="text-slate-400 text-sm">
                            {product.average_rating} ({product.reviews_count} reviews)
                        </span>
                    </div>

                    <div className="text-3xl font-extrabold text-indigo-400 mb-6">
                        ${parseFloat(product.price).toFixed(2)}
                    </div>

                    <p className="text-slate-300 leading-relaxed mb-8 text-base">
                        {product.description || product.short_description}
                    </p>

                    {/* Add to Cart */}
                    <div className="flex items-center gap-4 mt-auto">
                        <button
                            onClick={handleAddToCart}
                            disabled={addingToCart}
                            className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 disabled:opacity-60 disabled:cursor-not-allowed active:scale-95"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                            </svg>
                            {addingToCart ? 'Adding...' : 'Add to Cart'}
                        </button>
                        {cartMessage && (
                            <span className="text-sm font-medium text-emerald-400 animate-pulse">{cartMessage}</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="border-t border-white/10 pt-12">
                <h2 className="text-2xl font-bold text-white mb-8">Ratings & Reviews</h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Review Form */}
                    <div className="lg:col-span-1">
                        <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">Write a Review</h3>
                            <form onSubmit={handleSubmitReview} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Your Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={reviewForm.user_name}
                                        onChange={(e) => setReviewForm({ ...reviewForm, user_name: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Rating</label>
                                    <StarRating
                                        rating={reviewForm.rating}
                                        onRate={(rating) => setReviewForm({ ...reviewForm, rating })}
                                        size="lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Comment</label>
                                    <textarea
                                        rows={4}
                                        value={reviewForm.comment}
                                        onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
                                        placeholder="Share your experience..."
                                    />
                                </div>
                                {reviewMessage && (
                                    <p className={`text-sm font-medium ${reviewMessage.includes('success') ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {reviewMessage}
                                    </p>
                                )}
                                <button
                                    type="submit"
                                    disabled={submittingReview}
                                    className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-60 active:scale-95"
                                >
                                    {submittingReview ? 'Submitting...' : 'Submit Review'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Reviews List */}
                    <div className="lg:col-span-2 space-y-4">
                        {product.reviews && product.reviews.length > 0 ? (
                            product.reviews.map((review) => (
                                <div key={review.id} className="rounded-xl bg-white/5 border border-white/10 p-5 hover:bg-white/[0.07] transition-colors">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-sm font-bold text-white">
                                                {review.user_name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-medium text-white text-sm">{review.user_name}</p>
                                                <p className="text-xs text-slate-500">
                                                    {new Date(review.created_at).toLocaleDateString('en-US', {
                                                        year: 'numeric', month: 'short', day: 'numeric'
                                                    })}
                                                </p>
                                            </div>
                                        </div>
                                        <StarRating rating={review.rating} size="sm" />
                                    </div>
                                    {review.comment && (
                                        <p className="text-slate-300 text-sm mt-3 leading-relaxed">{review.comment}</p>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12 rounded-2xl bg-white/5 border border-white/10">
                                <p className="text-slate-400">No reviews yet. Be the first to review!</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
