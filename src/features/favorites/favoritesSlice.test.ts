import favoritesReducer, { addFavorite, removeFavorite } from './favoritesSlice';
import type { Product } from '../../types';
import { describe, test, expect } from 'vitest';

describe('favorites slice', () => {
    const initialState = {
        items: [],
    };

    const sampleProduct: Product = {
        id: 1,
        title: 'Test Product',
        price: 100,
        description: 'Test Description',
        category: 'Test Category',
        image: 'image.jpg',
        rating: { rate: 4.5, count: 10 },
    };

    test('should handle initial state', () => {
        expect(favoritesReducer(undefined, { type: 'unknown' })).toEqual(initialState);
    });

    test('should handle addFavorite', () => {
        const actual = favoritesReducer(initialState, addFavorite(sampleProduct));
        expect(actual.items).toHaveLength(1);
        expect(actual.items[0]).toEqual(sampleProduct);
    });

    test('should not add duplicate favorites', () => {
        // @ts-ignore
        const state = favoritesReducer(initialState, addFavorite(sampleProduct));
        const actual = favoritesReducer(state, addFavorite(sampleProduct));
        expect(actual.items).toHaveLength(1);
    });

    test('should handle removeFavorite', () => {
        // @ts-ignore
        const state = favoritesReducer(initialState, addFavorite(sampleProduct));
        const actual = favoritesReducer(state, removeFavorite(1));
        expect(actual.items).toHaveLength(0);
    });
});
