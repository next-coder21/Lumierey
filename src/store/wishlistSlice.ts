// src/store/wishlistSlice.ts
import { createSlice} from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../data/mockProducts';

interface WishlistState {
  items: Product[];
}

const loadWishlist = (): WishlistState => {
  if (typeof window === 'undefined') return { items: [] };
  
  try {
    const saved = localStorage.getItem('lumierey_wishlist');
    return saved ? JSON.parse(saved) : { items: [] };
  } catch (error) {
    console.error('Failed to load wishlist', error);
    return { items: [] };
  }
};

const initialState: WishlistState = loadWishlist();

export const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addToWishlist: (state, action: PayloadAction<Product>) => {
      if (!state.items.some(item => item.id === action.payload.id)) {
        state.items.push(action.payload);
      }
    },
    removeFromWishlist: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearWishlist: (state) => {
      state.items = [];
    }
  }
});

export const { addToWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;

// Middleware to persist wishlist
export const wishlistMiddleware = (store: any) => (next: any) => (action: any) => {
  const result = next(action);
  if (action.type?.startsWith('wishlist/')) {
    localStorage.setItem('lumierey_wishlist', JSON.stringify(store.getState().wishlist));
  }
  return result;
};

export default wishlistSlice.reducer;