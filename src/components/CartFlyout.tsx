// src/components/CartFlyout.tsx
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../store/store';
import { closeCart } from '../store/uiSlice';
import { createOrderStart } from '../store/orderSlice';
import { clearCart } from '../store/cartSlice';
import CartItem from './CartItem';
import { Link } from 'react-router-dom';

const CartFlyout = () => {
  const dispatch = useAppDispatch();
  const { isCartOpen } = useAppSelector(state => state.ui);
  const { items, totalAmount } = useAppSelector(state => state.cart);
  const { isAuthenticated } = useAppSelector(state => state.auth);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (isCartOpen && !target.closest('.cart-flyout') && !target.closest('.cart-button')) {
        dispatch(closeCart());
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCartOpen, dispatch]);

  const handleCheckout = () => {
    if (!isAuthenticated) {
      // Redirect to login with return URL
      dispatch(closeCart());
      return;
    }

    if (items.length === 0) return;

    dispatch(createOrderStart());
    // In a real app, you would navigate to checkout page
    dispatch(clearCart());
    dispatch(closeCart());
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black bg-opacity-50" />
          
          {/* Cart Panel */}
          <motion.div
            className="cart-flyout absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30 }}
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex justify-between items-center p-4 border-b">
                <h2 className="text-xl font-bold">Your Cart</h2>
                <button 
                  onClick={() => dispatch(closeCart())}
                  className="p-2 rounded-full hover:bg-gray-100"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-4">
                {items.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500 mb-4">Your cart is empty</p>
                    <Link
                      to="/shop"
                      onClick={() => dispatch(closeCart())}
                      className="inline-block bg-gold hover:bg-opacity-90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      Continue Shopping
                    </Link>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {items.map(item => (
                      <CartItem key={item.id} item={item} />
                    ))}
                  </ul>
                )}
              </div>

              {/* Footer */}
              <div className="border-t p-4">
                <div className="flex justify-between text-lg font-bold mb-4">
                  <span>Total:</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
                {isAuthenticated ? (
                  <button
                    onClick={handleCheckout}
                    disabled={items.length === 0}
                    className="w-full bg-gold hover:bg-opacity-90 text-white py-3 rounded-lg transition-colors disabled:opacity-70"
                  >
                    Checkout
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => dispatch(closeCart())}
                    className="block w-full text-center bg-gold hover:bg-opacity-90 text-white py-3 rounded-lg transition-colors"
                  >
                    Sign In to Checkout
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CartFlyout;