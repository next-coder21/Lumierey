// src/pages/OrdersPage.tsx
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchOrdersStart } from '../store/orderSlice';
import { format } from 'date-fns';

const OrdersPage = () => {
  const { orders, loading, error } = useAppSelector(state => state.orders);
  const { user } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (user) {
      dispatch(fetchOrdersStart());
      // In a real app, you would dispatch an async thunk to fetch orders from API
    }
  }, [user, dispatch]);

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm text-center">
        <p className="text-gray-600">Loading your orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm text-center">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm text-center">
        <p className="text-gray-600 mb-4">You haven't placed any orders yet.</p>
        <Link 
          to="/shop" 
          className="inline-block bg-gold hover:bg-opacity-90 text-white px-6 py-2 rounded-md font-medium transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h1 className="font-serif text-2xl mb-6">Order History</h1>
      
      <div className="space-y-6">
        {orders.map(order => (
          <div key={order.id} className="border rounded-lg p-4">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-medium">Order #{order.id}</h3>
                <p className="text-sm text-gray-500">
                  {format(new Date(order.createdAt), 'MMMM d, yyyy')}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                order.isDelivered ? 'bg-green-100 text-green-800' :
                order.isPaid ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {order.isDelivered ? 'Delivered' : order.isPaid ? 'Processing' : 'Pending'}
              </span>
            </div>
            
            <div className="border-t pt-4">
              <h4 className="font-medium mb-2">Items</h4>
              <ul className="space-y-2">
                {order.items.map(item => (
                  <li key={item.productId} className="flex justify-between">
                    <div className="flex items-center gap-3">
                      {item.image && (
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                      )}
                      <span>{item.name}</span>
                    </div>
                    <div className="text-right">
                      <p>${item.price.toFixed(2)} × {item.quantity}</p>
                      <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="border-t pt-4">
              <div className="flex justify-between mb-2">
                <span>Subtotal:</span>
                <span>${order.itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Shipping:</span>
                <span>${order.shippingPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Tax:</span>
                <span>${order.taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-medium border-t pt-2 mt-2">
                <span>Total:</span>
                <span>${order.totalPrice.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="border-t pt-4">
              <Link
                to={`/account/orders/${order.id}`}
                className="inline-block bg-gold hover:bg-opacity-90 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;