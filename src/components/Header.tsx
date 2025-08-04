// src/components/Header.tsx
import { Link, NavLink } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { logout } from '../store/authSlice';
import { 
  HeartIcon, 
  ShoppingBagIcon, 
  UserIcon,
  Bars3Icon,
  XMarkIcon 
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';
import CartButton from './CartButton';
import { useState } from 'react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { items: wishlistItems } = useAppSelector(state => state.wishlist);
  const { items: cartItems } = useAppSelector(state => state.cart);
  const { isAuthenticated, user } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const handleLogout = () => {
    dispatch(logout());
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="container mx-auto px-6 py-4">
        {/* Main Header */}
        <div className="flex justify-between items-center">
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-gray-700 hover:text-gold transition-colors"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>

          {/* Logo */}
          <Link 
            to="/" 
            className="text-3xl font-serif text-gray-900 hover:text-gold transition-colors flex items-center lg:mr-0 mr-auto lg:ml-0 ml-4"
          >
            Lumièrey
            <span className="text-gold">.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex gap-8 items-center">
            <NavLink 
              to="/shop" 
              className={({ isActive }) => 
                `header-link ${isActive ? 'text-gold' : 'text-gray-700'}`}
            >
              Shop
            </NavLink>
            <NavLink 
              to="/collections" 
              className={({ isActive }) => 
                `header-link ${isActive ? 'text-gold' : 'text-gray-700'}`}
            >
              Collections
            </NavLink>
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                `header-link ${isActive ? 'text-gold' : 'text-gray-700'}`}
            >
              Our Story
            </NavLink>
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center gap-6">
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-2">
                <span className="text-sm">Hi, {user?.name.split(' ')[0]}</span>
                <Link 
                  to="/account" 
                  className="p-2 text-gray-700 hover:text-gold transition-colors"
                  aria-label="Account"
                >
                  <UserIcon className="h-6 w-6" />
                </Link>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="hidden md:block p-2 text-gray-700 hover:text-gold transition-colors"
                aria-label="Login"
              >
                <UserIcon className="h-6 w-6" />
              </Link>
            )}
            
            <Link 
              to="/wishlist" 
              className="p-2 text-gray-700 hover:text-gold transition-colors relative"
              aria-label="Wishlist"
            >
              {wishlistItems.length > 0 ? (
                <HeartSolid className="h-6 w-6 text-red-500" />
              ) : (
                <HeartIcon className="h-6 w-6" />
              )}
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <div className="relative">
              <CartButton />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 space-y-2">
            <NavLink 
              to="/shop" 
              className={({ isActive }) => 
                `header-link-mobile ${isActive ? 'text-gold' : ''}`}
              onClick={toggleMobileMenu}
            >
              Shop
            </NavLink>
            <NavLink 
              to="/collections" 
              className={({ isActive }) => 
                `header-link-mobile ${isActive ? 'text-gold' : ''}`}
              onClick={toggleMobileMenu}
            >
              Collections
            </NavLink>
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                `header-link-mobile ${isActive ? 'text-gold' : ''}`}
              onClick={toggleMobileMenu}
            >
              Our Story
            </NavLink>
            
            {isAuthenticated ? (
              <>
                <NavLink 
                  to="/account" 
                  className={({ isActive }) => 
                    `header-link-mobile ${isActive ? 'text-gold' : ''}`}
                  onClick={toggleMobileMenu}
                >
                  My Account
                </NavLink>
                <button 
                  onClick={handleLogout}
                  className="header-link-mobile text-left w-full"
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink 
                to="/login" 
                className={({ isActive }) => 
                  `header-link-mobile ${isActive ? 'text-gold' : ''}`}
                onClick={toggleMobileMenu}
              >
                Sign In
              </NavLink>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;