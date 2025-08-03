// src/store/productSlice.ts
import { createSlice,} from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { mockProducts } from '../data/mockProducts';
import type { Product } from '../data/mockProducts'; 
interface ProductState {
  products: Product[];
  filteredProducts: Product[];
  currentCategory: string;
  searchTerm: string;
}

const initialState: ProductState = {
  products: mockProducts,
  filteredProducts: mockProducts,
  currentCategory: 'all',
  searchTerm: ''
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    filterProducts: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      applyFilters(state);
    },
    filterByCategory: (state, action: PayloadAction<string>) => {
      state.currentCategory = action.payload;
      applyFilters(state);
    },
    resetFilters: (state) => {
      state.currentCategory = 'all';
      state.searchTerm = '';
      state.filteredProducts = state.products;
    }
  }
});

// Helper function to apply both filters
function applyFilters(state: ProductState) {
  let results = state.products;
  
  // Apply category filter
  if (state.currentCategory !== 'all') {
    results = results.filter(p => p.category === state.currentCategory);
  }
  
  // Apply search filter
  if (state.searchTerm) {
    const term = state.searchTerm.toLowerCase();
    results = results.filter(p => 
      p.name.toLowerCase().includes(term) || 
      p.description.toLowerCase().includes(term)
    );
  }
  
  state.filteredProducts = results;
}

export const { 
  filterProducts, 
  filterByCategory,
  resetFilters 
} = productSlice.actions;

export default productSlice.reducer;