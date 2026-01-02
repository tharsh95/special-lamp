import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addFavorite, removeFavorite } from '../features/favorites/favoritesSlice';
import axios from 'axios';
import type { Product } from '../types';

const ProductDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const favorites = useAppSelector((state) => state.favorites.items);

    // We could select from store if we already fetched all, but fetching single ensures fresh data/direct access
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                console.error("Failed to fetch product", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id]);

    if (loading) return <div className="flex justify-center p-8"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
    if (!product) return <div className="text-center p-8">Product not found</div>;

    const isFavorite = favorites.some((p) => p.id === product.id);

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 max-w-4xl mx-auto">
            <div className="md:flex">
                <div className="md:flex-shrink-0 md:w-1/2 p-8 flex items-center justify-center bg-gray-50">
                    <img className="h-96 w-full object-contain mix-blend-multiply" src={product.image} alt={product.title} />
                </div>
                <div className="p-8 md:w-1/2 flex flex-col">
                    <div className="uppercase tracking-wide text-sm text-blue-500 font-semibold mb-1">{product.category}</div>
                    <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-4">{product.title}</h1>
                    <div className="flex items-center mb-6">
                        <span className="text-yellow-400 text-xl mr-1">★</span>
                        <span className="font-medium text-gray-600">{product.rating.rate}</span>
                        <span className="text-gray-400 ml-2">({product.rating.count} reviews)</span>
                    </div>
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">{product.description}</p>

                    <div className="mt-auto">
                        <div className="text-4xl font-bold text-gray-900 mb-6">${product.price.toFixed(2)}</div>
                        <div className="flex space-x-4">
                            <button
                                onClick={() => isFavorite ? dispatch(removeFavorite(product.id)) : dispatch(addFavorite(product))}
                                className={`flex-1 py-3 px-6 rounded-lg font-semibold flex items-center justify-center transition-colors ${isFavorite
                                    ? 'bg-red-50 text-red-600 border-2 border-red-100 hover:bg-red-100'
                                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-400'
                                    }`}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill={isFavorite ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                                {isFavorite ? 'Saved' : 'Save to Favorites'}
                            </button>
                            <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-blue-200 shadow-lg">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
