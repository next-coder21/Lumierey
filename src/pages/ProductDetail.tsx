import { useParams, Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/store';
import { addItem } from '../store/cartSlice';
import ImageGallery from '../components/ImageGallery';

const ProductDetail = () => {
  const { id } = useParams();
  const { products } = useAppSelector(state => state.products);
  const dispatch = useAppDispatch();

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <p className="text-gray-500 text-xl mb-6">Oops! We couldn't find that product.</p>
        <Link 
          to="/" 
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Product Image Section */}
        <div className="sticky top-20">
          <ImageGallery images={product.images} />
        </div>

        {/* Product Info Section */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
              {product.category}
            </span>

            <p className="text-3xl font-semibold text-gray-900 mb-6">
              ${product.price.toFixed(2)}
            </p>

            <div className="prose max-w-none mb-8 text-gray-700">
              <p>{product.description}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              onClick={() => dispatch(addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1
              }))}
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-lg shadow transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Add to Cart
            </button>

            <Link
              to="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-gray-300 text-gray-700 hover:text-gray-900 hover:border-gray-500 font-medium py-3 px-6 rounded-lg transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
