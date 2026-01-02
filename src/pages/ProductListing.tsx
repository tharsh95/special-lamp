import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchProducts, fetchCategories } from '../features/products/productsSlice';
import ProductCard from '../components/ProductCard';
import FilterBar from '../components/FilterBar';

const ProductListing: React.FC = () => {
    const dispatch = useAppDispatch();
    const { items, status, error, filters } = useAppSelector((state) => state.products);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchProducts());
            dispatch(fetchCategories());
        }
    }, [status, dispatch]);

    const filteredProducts = items.filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(filters.search.toLowerCase());
        const matchesCategory = filters.category ? product.category === filters.category : true;
        return matchesSearch && matchesCategory;
    }).sort((a, b) => {
        if (filters.sort === 'price-asc') return a.price - b.price;
        if (filters.sort === 'price-desc') return b.price - a.price;
        return 0;
    });

    if (status === 'loading') {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (status === 'failed') {
        return (
            <div className="text-center text-red-500 py-8">
                Error: {error}
            </div>
        );
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Our Products</h1>
                <p className="text-gray-600">Discover our collection of premium items.</p>
            </div>

            <FilterBar />

            {filteredProducts.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                    No products found matching your criteria.
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductListing;
