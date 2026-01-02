import React from 'react';
import { useAppSelector } from '../app/hooks';
import ProductCard from '../components/ProductCard';

const Favorites: React.FC = () => {
    const favorites = useAppSelector((state) => state.favorites.items);

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">My Favorites</h1>
                <p className="text-gray-600">Your saved items collection.</p>
            </div>

            {favorites.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-lg border border-gray-100">
                    <div className="text-6xl mb-4">💔</div>
                    <h2 className="text-xl font-medium text-gray-900 mb-2">No favorites yet</h2>
                    <p className="text-gray-500">Key items you love by clicking the heart icon.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {favorites.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Favorites;
