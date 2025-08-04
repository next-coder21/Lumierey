// src/pages/AccountPage.jsx
import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { UserIcon, CogIcon, ShoppingBagIcon, HeartIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

const AccountPage = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-serif text-charcoal mb-8 text-center">My Account</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="w-full lg:w-1/4">
            <div className="bg-white p-6 luxury-border rounded-lg shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-light-gray flex items-center justify-center">
                  <UserIcon className="h-8 w-8 text-charcoal" />
                </div>
                <div>
                  <h3 className="font-serif text-lg">Welcome back</h3>
                  <p className="text-sm text-gray-600">Premium Member</p>
                </div>
              </div>

              <nav className="space-y-2">
                <NavLink
                  to="profile"
                  className={({ isActive }) => 
                    `flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-gold bg-opacity-10 text-gold' : 'text-charcoal hover:bg-light-gray'}`
                  }
                >
                  <UserIcon className="h-5 w-5" />
                  <span>Profile</span>
                </NavLink>
                <NavLink
                  to="orders"
                  className={({ isActive }) => 
                    `flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-gold bg-opacity-10 text-gold' : 'text-charcoal hover:bg-light-gray'}`
                  }
                >
                  <ShoppingBagIcon className="h-5 w-5" />
                  <span>Orders</span>
                </NavLink>
                <NavLink
                  to="wishlist"
                  className={({ isActive }) => 
                    `flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-gold bg-opacity-10 text-gold' : 'text-charcoal hover:bg-light-gray'}`
                  }
                >
                  <HeartIcon className="h-5 w-5" />
                  <span>Wishlist</span>
                </NavLink>
                <NavLink
                  to="settings"
                  className={({ isActive }) => 
                    `flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-gold bg-opacity-10 text-gold' : 'text-charcoal hover:bg-light-gray'}`
                  }
                >
                  <CogIcon className="h-5 w-5" />
                  <span>Settings</span>
                </NavLink>
                <NavLink
                  to="security"
                  className={({ isActive }) => 
                    `flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-gold bg-opacity-10 text-gold' : 'text-charcoal hover:bg-light-gray'}`
                  }
                >
                  <ShieldCheckIcon className="h-5 w-5" />
                  <span>Security</span>
                </NavLink>
              </nav>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="w-full lg:w-3/4">
            <div className="bg-white p-8 luxury-border rounded-lg shadow-sm">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;