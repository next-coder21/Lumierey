// src/hooks/useCartPersistence.ts
import { useEffect } from 'react';
import { useAppDispatch } from '../store/store';
import { replaceCart } from '../store/cartSlice';

export const useCartPersistence = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Load cart on initial render
    const loadCart = () => {
      try {
        const savedCart = localStorage.getItem('lumierey_cart');
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);
          dispatch(replaceCart(parsedCart));
        }
      } catch (error) {
        console.error('Failed to load cart from localStorage', error);
      }
    };

    // Sync across tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'lumierey_cart') {
        try {
          if (e.newValue) {
            const parsedCart = JSON.parse(e.newValue);
            dispatch(replaceCart(parsedCart));
          } else {
            dispatch(replaceCart({ items: [], totalQuantity: 0, totalAmount: 0 }));
          }
        } catch (error) {
          console.error('Failed to sync cart from storage', error);
        }
      }
    };

    loadCart();
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [dispatch]);
};