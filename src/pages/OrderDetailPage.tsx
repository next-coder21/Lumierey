// src/pages/OrderDetailPage.tsx
import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchOrderStart, resetOrderState } from '../store/orderSlice';
import { format } from 'date-fns';

const OrderDetailPage = () => {
  const { id } = useParams();
  const { currentOrder, loading, error } = useAppSelector(state => state.orders);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (id) {
      dispatch(fetchOrderStart());
      // In a real app, you would dispatch an async thunk to fetch the order by ID
    }

    return () => {
      dispatch(resetOrderState());
    };
  }, [id, dispatch]);

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm text-center">
        <p className="text-gray-600">Loading order details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm text-center">
        <p className="text-red-600">{error}</p>
        <Link 
          to="/account/orders" 
          className="inline-block mt-4 bg-gold hover:bg-opacity-90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          Back to Orders
        </Link>
      </div>
    );
  }

  if (!currentOrder) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm text-center">
        <p className="text-gray-600">Order not found</p>
        <Link 
          to="/account/orders" 
          className="inline-block mt-4 bg-gold hover:bg-opacity-90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="mb-6">
        <Link 
          to="/account/orders" 
          className="inline-flex items-center text-gold hover:underline"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Orders
        </Link>
        <h1 className="font-serif text-2xl mt-2">Order #{currentOrder.id}</h1>
        <p className="text-sm text-gray-500">
          Placed on {format(new Date(currentOrder.createdAt), 'MMMM d, yyyy')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="border rounded-lg p-4 mb-6">
            <h2 className="font-medium text-lg mb-4">Order Items</h2>
            <ul className="space-y-4">
              {currentOrder.items.map(item => (
                <li key={item.productId} className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    {item.image && (
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                    )}
                    <div>
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="border rounded-lg p-4">
            <h2 className="font-medium text-lg mb-4">Shipping Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Shipping Address</h3>
                <p>
                  {currentOrder.shippingAddress.firstName} {currentOrder.shippingAddress.lastName}<br />
                  {currentOrder.shippingAddress.address1}<br />
                  {currentOrder.shippingAddress.address2 && (
                    <>{currentOrder.shippingAddress.address2}<br /></>
                  )}
                  {currentOrder.shippingAddress.city}, {currentOrder.shippingAddress.state} {currentOrder.shippingAddress.zipCode}<br />
                  {currentOrder.shippingAddress.country}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Contact Information</h3>
                <p>
                  Email: {currentOrder.shippingAddress.email || 'Not provided'}<br />
                  Phone: {currentOrder.shippingAddress.phone || 'Not provided'}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Shipping Method</h3>
                <p>Standard Shipping</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Payment Method</h3>
                <p>{currentOrder.paymentMethod}</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="border rounded-lg p-4 sticky top-4">
            <h2 className="font-medium text-lg mb-4">Order Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${currentOrder.itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>${currentOrder.shippingPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span>${currentOrder.taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-medium border-t pt-2 mt-2">
                <span>Total:</span>
                <span>${currentOrder.totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Order Status</h3>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  currentOrder.isDelivered ? 'bg-green-100 text-green-800' :
                  currentOrder.isPaid ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {currentOrder.isDelivered ? 'Delivered' : currentOrder.isPaid ? 'Processing' : 'Pending'}
                </span>
                {currentOrder.isDelivered && currentOrder.deliveredAt && (
                  <span className="text-sm text-gray-500">
                    on {format(new Date(currentOrder.deliveredAt), 'MMMM d, yyyy')}
                  </span>
                )}
              </div>
            </div>

            {!currentOrder.isPaid && (
              <button
                className="w-full mt-6 bg-gold hover:bg-opacity-90 text-white py-2 rounded-md font-medium transition-colors"
              >
                Pay Now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;