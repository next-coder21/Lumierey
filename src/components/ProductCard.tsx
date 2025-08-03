import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppDispatch } from '../store/store';
import { addItem } from '../store/cartSlice';
import WishlistButton from './WishlistButton';

const ProductCard = ({ product }) => {
  const dispatch = useAppDispatch();

  return (
    <motion.div 
      className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <WishlistButton product={product} />
      <Link to={`/product/${product.id}`} className="block group">
        <div className="relative pt-[120%] bg-gray-50 overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="absolute top-0 left-0 w-full h-full object-contain p-6 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </Link>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <Link to={`/product/${product.id}`}>
              <h3 className="font-serif text-xl hover:text-gold transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="text-sm text-gold uppercase tracking-wider">
              {product.category}
            </p>
          </div>
          <p className="font-medium">${product.price.toFixed(2)}</p>
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            dispatch(addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.images[0],
              quantity: 1
            }));
          }}
          className="w-full mt-4 bg-charcoal hover:bg-opacity-90 text-white py-2 rounded-sm text-sm transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;