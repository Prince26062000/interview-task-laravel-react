import React from 'react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';

export default function ProductCard({ product }) {
    return (
        <Link
            to={`/products/${product.id}`}
            className="group block rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-indigo-500/40 hover:bg-white/[0.07] transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1"
        >
            {/* Image */}
            <div className="aspect-square bg-gradient-to-br from-slate-800 to-slate-700 overflow-hidden relative">
                {product.image_url ? (
                    <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-16 h-16 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Content */}
            <div className="p-4 space-y-2">
                <h3 className="font-semibold text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
                    {product.name}
                </h3>

                <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed">
                    {product.short_description || product.description}
                </p>

                <div className="flex items-center justify-between pt-2">
                    <span className="text-lg font-bold text-indigo-400">
                        ${parseFloat(product.price).toFixed(2)}
                    </span>
                    <div className="flex items-center gap-1.5">
                        <StarRating rating={Math.round(product.average_rating)} size="sm" />
                        <span className="text-xs text-slate-500">
                            ({product.reviews_count})
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
