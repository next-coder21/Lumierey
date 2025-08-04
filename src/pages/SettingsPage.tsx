// src/pages/SettingsPage.tsx
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/store';
import { logout } from '../store/authSlice';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const SettingsPage = () => {
  const { user } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      setIsDeleting(true);
      // In a real app, you would dispatch an action to delete the account
      setTimeout(() => {
        dispatch(logout());
        toast.success('Account deleted successfully');
      }, 1500);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h1 className="font-serif text-2xl mb-6">Account Settings</h1>
      
      <div className="space-y-8">
        <div>
          <h2 className="font-medium text-lg mb-4">Account Information</h2>
          <div className="space-y-2">
            <p><span className="text-gray-500">Name:</span> {user?.name}</p>
            <p><span className="text-gray-500">Email:</span> {user?.email}</p>
            <p><span className="text-gray-500">Member Since:</span> {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
          </div>
        </div>

        <div>
          <h2 className="font-medium text-lg mb-4">Password</h2>
          <Link
            to="/account/settings/change-password"
            className="inline-block bg-gold hover:bg-opacity-90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            Change Password
          </Link>
        </div>

        <div>
          <h2 className="font-medium text-lg mb-4 text-red-600">Danger Zone</h2>
          <div className="border border-red-200 rounded-lg p-4 bg-red-50">
            <h3 className="font-medium mb-2">Delete Account</h3>
            <p className="text-sm text-gray-600 mb-4">
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <button
              onClick={handleDeleteAccount}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-70"
            >
              {isDeleting ? 'Deleting...' : 'Delete Account'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;