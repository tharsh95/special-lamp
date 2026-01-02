import productsReducer, { setSearch, setCategory, setSort } from './productsSlice';
import type { ProductsState } from '../../types';
import { describe, test, expect } from 'vitest';

describe('products slice', () => {
    const initialState: ProductsState = {
        items: [],
        status: 'idle',
        error: null,
        filters: {
            search: '',
            category: '',
            sort: '',
        },
        categories: [],
    };

    test('should handle initial state', () => {
        expect(productsReducer(undefined, { type: 'unknown' })).toEqual(initialState);
    });

    test('should handle setSearch', () => {
        const actual = productsReducer(initialState, setSearch('test'));
        expect(actual.filters.search).toEqual('test');
    });

    test('should handle setCategory', () => {
        const actual = productsReducer(initialState, setCategory('electronics'));
        expect(actual.filters.category).toEqual('electronics');
    });

    test('should handle setSort', () => {
        const actual = productsReducer(initialState, setSort('price-asc'));
        expect(actual.filters.sort).toEqual('price-asc');
    });
});
