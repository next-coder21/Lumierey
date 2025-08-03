import { useAppSelector } from '../store/store';
import ProductCard from './ProductCard';

const ProductGrid = () => {
  const { filteredProducts } = useAppSelector(state => state.products);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {filteredProducts.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
        />
      ))}
    </div>
  );
};

export default ProductGrid;