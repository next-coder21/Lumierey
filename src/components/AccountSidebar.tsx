// src/components/AccountSidebar.tsx
import { NavLink } from 'react-router-dom';
import { useAppSelector } from '../store/store';
import { UserIcon, ShoppingBagIcon, HeartIcon, MapPinIcon, CogIcon } from '@heroicons/react/24/outline';

const AccountSidebar = () => {
  const { user } = useAppSelector(state => state.auth);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
          <UserIcon className="h-6 w-6 text-gray-400" />
        </div>
        <div>
          <h2 className="font-serif text-lg">{user?.name}</h2>
          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>
      </div>
      
      <nav className="space-y-2">
        <NavLink 
          to="/account/profile" 
          className={({ isActive }) => 
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-50 ${isActive ? 'text-gold font-medium' : 'text-gray-700'}`
          }
        >
          <UserIcon className="h-5 w-5" />
          <span>Profile</span>
        </NavLink>
        <NavLink 
          to="/account/orders" 
          className={({ isActive }) => 
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-50 ${isActive ? 'text-gold font-medium' : 'text-gray-700'}`
          }
        >
          <ShoppingBagIcon className="h-5 w-5" />
          <span>Orders</span>
        </NavLink>
        <NavLink 
          to="/account/wishlist" 
          className={({ isActive }) => 
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-50 ${isActive ? 'text-gold font-medium' : 'text-gray-700'}`
          }
        >
          <HeartIcon className="h-5 w-5" />
          <span>Wishlist</span>
        </NavLink>
        <NavLink 
          to="/account/addresses" 
          className={({ isActive }) => 
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-50 ${isActive ? 'text-gold font-medium' : 'text-gray-700'}`
          }
        >
          <MapPinIcon className="h-5 w-5" />
          <span>Addresses</span>
        </NavLink>
        <NavLink 
          to="/account/settings" 
          className={({ isActive }) => 
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-50 ${isActive ? 'text-gold font-medium' : 'text-gray-700'}`
          }
        >
          <CogIcon className="h-5 w-5" />
          <span>Settings</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default AccountSidebar;