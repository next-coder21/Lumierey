import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartState {
  items: CartItem[];
  totalQuantity: number;
  totalAmount: number;
}

// Helper function to calculate totals
const calculateTotals = (items: CartItem[]) => {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return { totalQuantity, totalAmount };
};

// Load cart from localStorage
const loadCart = (): CartState => {
  if (typeof window === 'undefined') {
    return { items: [], totalQuantity: 0, totalAmount: 0 };
  }

  try {
    const savedCart = localStorage.getItem('lumierey_cart');
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);
      // Validate loaded cart structure
      if (parsedCart.items && Array.isArray(parsedCart.items)) {
        const { totalQuantity, totalAmount } = calculateTotals(parsedCart.items);
        return {
          items: parsedCart.items,
          totalQuantity,
          totalAmount
        };
      }
    }
  } catch (error) {
    console.error('Failed to load cart from localStorage', error);
  }

  return { items: [], totalQuantity: 0, totalAmount: 0 };
};

const initialState: CartState = loadCart();

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      
      const { totalQuantity, totalAmount } = calculateTotals(state.items);
      state.totalQuantity = totalQuantity;
      state.totalAmount = totalAmount;
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      const { totalQuantity, totalAmount } = calculateTotals(state.items);
      state.totalQuantity = totalQuantity;
      state.totalAmount = totalAmount;
    },
    updateQuantity: (state, action: PayloadAction<{id: string; quantity: number}>) => {
      const item = state.items.find(item => item.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;
        const { totalQuantity, totalAmount } = calculateTotals(state.items);
        state.totalQuantity = totalQuantity;
        state.totalAmount = totalAmount;
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
    replaceCart: (state, action: PayloadAction<CartState>) => {
      state.items = action.payload.items;
      state.totalQuantity = action.payload.totalQuantity;
      state.totalAmount = action.payload.totalAmount;
    }
  }
});

// Action creators
export const { 
  addItem, 
  removeItem, 
  updateQuantity, 
  clearCart,
  replaceCart 
} = cartSlice.actions;

// Middleware to save to localStorage
export const cartMiddleware = (store: any) => (next: any) => (action: any) => {
  const result = next(action);
  
  if (action.type?.startsWith('cart/') && !action.type?.endsWith('/replaceCart')) {
    const { cart } = store.getState();
    try {
      localStorage.setItem('lumierey_cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Failed to save cart to localStorage', error);
    }
  }
  
  return result;
};

export default cartSlice.reducer;