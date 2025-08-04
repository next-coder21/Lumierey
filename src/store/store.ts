// src/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import type { TypedUseSelectorHook } from 'react-redux';
import { useDispatch, useSelector } from 'react-redux';
import cartReducer, { cartMiddleware } from './cartSlice';
import productReducer from './productSlice';
import uiReducer from './uiSlice';
import wishlistReducer, { wishlistMiddleware } from './wishlistSlice';
import authReducer, { authMiddleware } from './authSlice';
import orderReducer from './orderSlice';
import addressReducer from './addressSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
    ui: uiReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
    orders: orderReducer,
    addresses: addressReducer
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware()
      .concat(cartMiddleware)
      .concat(wishlistMiddleware)
      .concat(authMiddleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;