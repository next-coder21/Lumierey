import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';

const Product = () => {
  const dispatch = useDispatch();

  const demoProduct = {
    id: '1',
    name: 'Lumière Eau de Parfum',
    price: 99,
  };

  return (
    <div className="p-4 border rounded">
      <h2>{demoProduct.name}</h2>
      <p>${demoProduct.price}</p>
      <button 
        onClick={() => dispatch(addItem(demoProduct))}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default Product;