import { screen, fireEvent } from '@testing-library/react';
import { renderWithProviders } from '../test/utils';
import ProductCard from './ProductCard';
import type { Product } from '../types';
import { describe, test, expect } from 'vitest';

const sampleProduct: Product = {
    id: 1,
    title: 'Test Product',
    price: 100,
    description: 'Test Description',
    category: 'Test Category',
    image: 'image.jpg',
    rating: { rate: 4.5, count: 10 },
};

describe('ProductCard', () => {
    test('renders product details', () => {
        renderWithProviders(<ProductCard product={sampleProduct} />);

        expect(screen.getByText('Test Product')).toBeInTheDocument();
        expect(screen.getByText('$100.00')).toBeInTheDocument();
        expect(screen.getByText('Test Category')).toBeInTheDocument();
    });

    test('toggles favorite on click', async () => {
        const { store } = renderWithProviders(<ProductCard product={sampleProduct} />);

        const favoriteBtn = screen.getByLabelText('Add to favorites');
        fireEvent.click(favoriteBtn);

        expect(store.getState().favorites.items).toHaveLength(1);
    });
});
