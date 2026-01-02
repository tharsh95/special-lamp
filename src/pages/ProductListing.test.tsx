import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '../test/utils';
import ProductListing from './ProductListing';
import { vi, describe, test, expect } from 'vitest';
import axios from 'axios';

// Mock axios
vi.mock('axios');

const mockProducts = [
    {
        id: 1,
        title: 'Fjallraven - Foldsack No. 1 Backpack',
        price: 109.95,
        description: 'Your perfect pack for everyday use and walks in the forest.',
        category: 'men\'s clothing',
        image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
        rating: { rate: 3.9, count: 120 }
    },
    {
        id: 2,
        title: 'Mens Casual Premium Slim Fit T-Shirts',
        price: 22.3,
        description: 'Slim-fitting style, contrast raglan long sleeve.',
        category: 'men\'s clothing',
        image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg',
        rating: { rate: 4.1, count: 259 }
    }
];

describe('ProductListing Integration', () => {
    test('fetches and displays products', async () => {
        (axios.get as any).mockResolvedValueOnce({ data: mockProducts });
        (axios.get as any).mockResolvedValueOnce({ data: ['men\'s clothing', 'jewelery'] }); // Categories

        renderWithProviders(<ProductListing />);

        // Should show loading initially (we can check for the spinner key or class, or just wait)
        // Let's just wait for the products to appear which implies loading is done

        await waitFor(() => {
            expect(screen.getByText('Fjallraven - Foldsack No. 1 Backpack')).toBeInTheDocument();
            expect(screen.getByText('Mens Casual Premium Slim Fit T-Shirts')).toBeInTheDocument();
        });

        // Header should be visible now
        expect(screen.getByText(/discover/i)).toBeInTheDocument();
    });
});
