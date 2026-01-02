import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../../types';

interface FavoritesState {
    items: Product[];
}

// Load from local storage if available for persistence (optional but good UX)
const loadFavorites = (): Product[] => {
    try {
        const serialized = localStorage.getItem('favorites');
        return serialized ? JSON.parse(serialized) : [];
    } catch (e) {
        return [];
    }
};

const initialState: FavoritesState = {
    items: loadFavorites(),
};

const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        addFavorite: (state, action: PayloadAction<Product>) => {
            if (!state.items.find((p) => p.id === action.payload.id)) {
                state.items.push(action.payload);
                localStorage.setItem('favorites', JSON.stringify(state.items));
            }
        },
        removeFavorite: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter((p) => p.id !== action.payload);
            localStorage.setItem('favorites', JSON.stringify(state.items));
        },
    },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
