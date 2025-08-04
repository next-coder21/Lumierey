// src/pages/AddressesPage.tsx
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/store';
import { 
  fetchAddressesStart,
  addAddressStart,
  updateAddressStart,
  deleteAddressStart,
  setDefaultAddressStart
} from '../store/addressSlice';
import { toast } from 'react-toastify';
import AddressForm from '../components/AddressForm';
import { TrashIcon, PencilIcon, StarIcon as StarSolid } from '@heroicons/react/24/solid';
import { StarIcon as StarOutline } from '@heroicons/react/24/outline';

const AddressesPage = () => {
  const { addresses, loading, error, success } = useAppSelector(state => state.addresses);
  const dispatch = useAppDispatch();
  const [editingAddress, setEditingAddress] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    dispatch(fetchAddressesStart());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
    if (success) {
      toast.success('Operation completed successfully');
      setShowForm(false);
      setEditingAddress(null);
    }
  }, [error, success]);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      dispatch(deleteAddressStart(id));
    }
  };

  const handleSetDefault = (id: string) => {
    dispatch(setDefaultAddressStart(id));
  };

  const defaultAddress = addresses.find(addr => addr.isDefault);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-serif text-2xl">My Addresses</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-gold hover:bg-opacity-90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          Add New Address
        </button>
      </div>

      {loading && !showForm ? (
        <p className="text-gray-600">Loading your addresses...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : showForm ? (
        <AddressForm 
          address={editingAddress ? addresses.find(a => a.id === editingAddress) : undefined}
          onCancel={() => {
            setShowForm(false);
            setEditingAddress(null);
          }}
          onSubmit={(addressData) => {
            if (editingAddress) {
              dispatch(updateAddressStart({ id: editingAddress, ...addressData }));
            } else {
              dispatch(addAddressStart(addressData));
            }
          }}
        />
      ) : addresses.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">You haven't saved any addresses yet.</p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-gold hover:bg-opacity-90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            Add Your First Address
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {defaultAddress && (
            <div className="border rounded-lg p-4 relative">
              <div className="flex items-center gap-2 mb-2">
                <StarSolid className="h-5 w-5 text-yellow-500" />
                <span className="font-medium">Default Address</span>
              </div>
              <p>
                {defaultAddress.firstName} {defaultAddress.lastName}<br />
                {defaultAddress.address1}<br />
                {defaultAddress.address2 && <>{defaultAddress.address2}<br /></>}
                {defaultAddress.city}, {defaultAddress.state} {defaultAddress.zipCode}<br />
                {defaultAddress.country}
              </p>
              {defaultAddress.phone && <p className="mt-2">Phone: {defaultAddress.phone}</p>}
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => {
                    setEditingAddress(defaultAddress.id);
                    setShowForm(true);
                  }}
                  className="p-1 text-gray-500 hover:text-gold transition-colors"
                  aria-label="Edit address"
                >
                  <PencilIcon className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handleDelete(defaultAddress.id)}
                  className="p-1 text-gray-500 hover:text-red-500 transition-colors"
                  aria-label="Delete address"
                >
                  <TrashIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}

          {addresses.filter(a => !a.isDefault).map(address => (
            <div key={address.id} className="border rounded-lg p-4 relative">
              <button
                onClick={() => handleSetDefault(address.id)}
                className="flex items-center gap-2 mb-2 text-gray-500 hover:text-gold transition-colors"
                aria-label="Set as default address"
              >
                <StarOutline className="h-5 w-5" />
                <span>Set as default</span>
              </button>
              <p>
                {address.firstName} {address.lastName}<br />
                {address.address1}<br />
                {address.address2 && <>{address.address2}<br /></>}
                {address.city}, {address.state} {address.zipCode}<br />
                {address.country}
              </p>
              {address.phone && <p className="mt-2">Phone: {address.phone}</p>}
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => {
                    setEditingAddress(address.id);
                    setShowForm(true);
                  }}
                  className="p-1 text-gray-500 hover:text-gold transition-colors"
                  aria-label="Edit address"
                >
                  <PencilIcon className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handleDelete(address.id)}
                  className="p-1 text-gray-500 hover:text-red-500 transition-colors"
                  aria-label="Delete address"
                >
                  <TrashIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddressesPage;