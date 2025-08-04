// src/pages/ProfilePage.tsx
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/store';
import { updateUserStart, updateUserSuccess, updateUserFailure, clearAuthError } from '../store/authSlice';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

type FormData = {
  name: string;
  email: string;
  phone?: string;
};

const ProfilePage = () => {
  const { user, isLoading, error } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        email: user.email,
        phone: user.phone || ''
      });
    }
  }, [user, reset]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch]);

  const onSubmit = handleSubmit(async (data) => {
    if (!user) return;
    
    try {
      dispatch(updateUserStart());
      // In a real app, you would call your API here
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedUser = {
        ...user,
        name: data.name,
        email: data.email,
        phone: data.phone || undefined
      };
      
      dispatch(updateUserSuccess(updatedUser));
      toast.success('Profile updated successfully');
    } catch (err) {
      dispatch(updateUserFailure('Failed to update profile'));
    }
  });

  if (!user) return null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h1 className="font-serif text-2xl mb-6">Profile Information</h1>
      
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            {...register('name', { required: 'Name is required' })}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
              errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-gold'
            }`}
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            {...register('email', { 
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address'
              }
            })}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
              errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-gold'
            }`}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            {...register('phone')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="bg-gold hover:bg-opacity-90 text-white px-6 py-2 rounded-md font-medium transition-colors disabled:opacity-70"
        >
          {isLoading ? 'Updating...' : 'Update Profile'}
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;