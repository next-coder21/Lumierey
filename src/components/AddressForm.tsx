// src/components/AddressForm.tsx
import { useForm } from 'react-hook-form';
import type { Address } from '../store/addressSlice';

// Define the props interface
interface AddressFormProps {
  address?: Address;
  onSubmit: (data: Omit<Address, 'id' | 'isDefault'>) => void;
  onCancel: () => void;
}

const AddressForm = ({ address, onSubmit, onCancel }: AddressFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<Omit<Address, 'id' | 'isDefault'>>({
    defaultValues: address || {
      firstName: '',
      lastName: '',
      address1: '',
      address2: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'United States',
      phone: ''
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
            First Name
          </label>
          <input
            type="text"
            id="firstName"
            {...register('firstName', { required: 'First name is required' })}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
              errors.firstName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-gold'
            }`}
          />
          {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>}
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            {...register('lastName', { required: 'Last name is required' })}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
              errors.lastName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-gold'
            }`}
          />
          {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="address1" className="block text-sm font-medium text-gray-700 mb-1">
          Street Address
        </label>
        <input
          type="text"
          id="address1"
          {...register('address1', { required: 'Street address is required' })}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
            errors.address1 ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-gold'
          }`}
        />
        {errors.address1 && <p className="mt-1 text-sm text-red-600">{errors.address1.message}</p>}
      </div>

      <div>
        <label htmlFor="address2" className="block text-sm font-medium text-gray-700 mb-1">
          Apartment, Suite, etc. (Optional)
        </label>
        <input
          type="text"
          id="address2"
          {...register('address2')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gold"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
            City
          </label>
          <input
            type="text"
            id="city"
            {...register('city', { required: 'City is required' })}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
              errors.city ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-gold'
            }`}
          />
          {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>}
        </div>
        <div>
          <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
            State/Province
          </label>
          <input
            type="text"
            id="state"
            {...register('state', { required: 'State is required' })}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
              errors.state ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-gold'
            }`}
          />
          {errors.state && <p className="mt-1 text-sm text-red-600">{errors.state.message}</p>}
        </div>
        <div>
          <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-1">
            ZIP/Postal Code
          </label>
          <input
            type="text"
            id="zipCode"
            {...register('zipCode', { required: 'ZIP code is required' })}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
              errors.zipCode ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-gold'
            }`}
          />
          {errors.zipCode && <p className="mt-1 text-sm text-red-600">{errors.zipCode.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
          Country
        </label>
        <select
          id="country"
          {...register('country', { required: 'Country is required' })}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
            errors.country ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-gold'
          }`}
        >
          <option value="United States">United States</option>
          <option value="Canada">Canada</option>
          <option value="United Kingdom">United Kingdom</option>
        </select>
        {errors.country && <p className="mt-1 text-sm text-red-600">{errors.country.message}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number (Optional)
        </label>
        <input
          type="tel"
          id="phone"
          {...register('phone')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gold"
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-gold hover:bg-opacity-90 text-white rounded-md transition-colors"
        >
          {address ? 'Update Address' : 'Save Address'}
        </button>
      </div>
    </form>
  );
};

export default AddressForm;