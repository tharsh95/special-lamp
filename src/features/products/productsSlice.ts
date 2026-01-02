import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import type { Product, ProductsState } from '../../types';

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

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    const response = await axios.get('https://fakestoreapi.com/products');
    return response.data as Product[];
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async () => {
    const response = await axios.get('https://fakestoreapi.com/products/categories');
    return response.data as string[];
});

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setSearch: (state, action: PayloadAction<string>) => {
            state.filters.search = action.payload;
        },
        setCategory: (state, action: PayloadAction<string>) => {
            state.filters.category = action.payload;
        },
        setSort: (state, action: PayloadAction<'price-asc' | 'price-desc' | ''>) => {
            state.filters.sort = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to fetch products';
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload;
            });
    },
});

export const { setSearch, setCategory, setSort } = productsSlice.actions;

export default productsSlice.reducer;
