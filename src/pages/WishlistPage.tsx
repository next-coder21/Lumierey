import { useAppSelector } from '../store/store';
import ProductGrid from '../components/ProductGrid';
import EmptyState from '../components/EmptyState';

const WishlistPage = () => {
  const { items } = useAppSelector(state => state.wishlist);

  if (items.length === 0) {
    return (
      <EmptyState 
        title="Your Wishlist is Empty"
        description="Save your favorite fragrances to revisit them later"
        icon="❤️"
      />
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl mb-8">Your Wishlist</h1>
      <ProductGrid products={items} />
    </div>
  );
};

export default WishlistPage;