import { useAppDispatch, useAppSelector } from '../store/store';
import { filterByCategory } from '../store/productSlice';
import { categories } from '../data/mockProducts';

const CategoryFilter = () => {
  const dispatch = useAppDispatch();
  const { currentCategory } = useAppSelector(state => state.products);

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {categories.map(category => (
        <button
          key={category.id}
          onClick={() => dispatch(filterByCategory(category.id))}
          className={`px-4 py-2 text-sm uppercase tracking-wider transition-colors
            ${currentCategory === category.id 
              ? 'bg-gold text-red' 
              : 'bg-white text-charcoal hover:bg-gray-50'}
            ${category.id === 'all' ? 'md:hidden' : ''}`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;