import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';

const Cart = () => {
  // Access the correct property from state
  const { items: cartItems, totalAmount } = useSelector((state: RootState) => state.cart);

  return (
    <div className="p-4 border rounded">
      <h2 className="font-bold">Cart ({cartItems.length})</h2>
      <ul>
        {cartItems.map(item => (
          <li key={item.id}>
            {item.name} - ${item.price} × {item.quantity}
          </li>
        ))}
      </ul>
      <div className="font-bold mt-2">
        Total: ${totalAmount.toFixed(2)}
      </div>
    </div>
  );
};

export default Cart;