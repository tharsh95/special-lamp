import React from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addFavorite, removeFavorite } from '../features/favorites/favoritesSlice';
import type { Product } from '../types';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const dispatch = useAppDispatch();
    const favorites = useAppSelector((state) => state.favorites.items);
    const isFavorite = favorites.some((p) => p.id === product.id);

    const toggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        if (isFavorite) {
            dispatch(removeFavorite(product.id));
        } else {
            dispatch(addFavorite(product));
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col h-full border border-gray-100">
            <Link to={`/product/${product.id}`} className="block relative pt-[100%]">
                <img
                    src={product.image}
                    alt={product.title}
                    className="absolute top-0 left-0 w-full h-full object-contain p-4"
                />
            </Link>
            <div className="p-4 flex flex-col flex-grow">
                <Link to={`/product/${product.id}`} className="text-lg font-semibold text-gray-800 hover:text-blue-600 line-clamp-2 mb-2">
                    {product.title}
                </Link>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                    <div className="flex items-center text-sm text-gray-500">
                        <span className="text-yellow-400 mr-1">★</span>
                        {product.rating.rate} ({product.rating.count})
                    </div>
                </div>
                <div className="mt-auto pt-3 flex justify-between items-center border-t border-gray-100">
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full uppercase tracking-wider">{product.category}</span>
                    <button
                        onClick={toggleFavorite}
                        className={`p-2 rounded-full transition-colors ${isFavorite ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-red-500 hover:bg-gray-50'
                            }`}
                        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={isFavorite ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
