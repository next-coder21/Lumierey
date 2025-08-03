import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/store';
import { addToWishlist, removeFromWishlist } from '../store/wishlistSlice';
import { HeartIcon } from '@heroicons/react/24/solid';
import { HeartIcon as HeartOutline } from '@heroicons/react/24/outline';

const WishlistButton = ({ product }: { product: Product }) => {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector(state => state.wishlist);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    setIsWishlisted(items.some(item => item.id === product.id));
  }, [items, product.id]);

  const handleClick = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  return (
    <button
      onClick={handleClick}
      className="absolute top-3 right-3 p-2 bg-white bg-opacity-80 rounded-full shadow-md hover:bg-opacity-100 transition-all"
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      {isWishlisted ? (
        <HeartIcon className="h-5 w-5 text-red-500" />
      ) : (
        <HeartOutline className="h-5 w-5 text-gray-700" />
      )}
    </button>
  );
};

export default WishlistButton;