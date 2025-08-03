// src/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import type { TypedUseSelectorHook } from 'react-redux';
import {useDispatch, useSelector} from 'react-redux'
import cartReducer,{cartMiddleware} from './cartSlice';
import productReducer from './productSlice';
import uiReducer from './uiSlice'
import wishlistReducer, { wishlistMiddleware } from './wishlistSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
    ui:uiReducer,
      wishlist: wishlistReducer
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware().concat(cartMiddleware)  .concat(wishlistMiddleware)
});

// Define types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Export typed hooks
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;