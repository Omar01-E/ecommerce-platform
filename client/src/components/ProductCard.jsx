import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const StarIcon = ({ filled }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`w-3.5 h-3.5 ${filled ? 'text-yellow-400' : 'text-slate-600'}`}
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const categoryColors = {
  Electronics: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  Clothing: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Books: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  Home: 'bg-green-500/20 text-green-300 border-green-500/30',
};

export default function ProductCard({ product }) {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(product._id);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <StarIcon key={i} filled={i < Math.floor(rating)} />
    ));
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inCart) {
      addToCart(product);
    }
  };

  return (
    <Link to={`/product/${product._id}`} className="group block">
      <div className="card hover:border-slate-500 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/20 hover:-translate-y-1">
        {/* Image */}
        <div className="relative overflow-hidden bg-slate-700 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-slate-900/70 flex items-center justify-center">
              <span className="text-white font-semibold text-sm bg-slate-800 px-3 py-1 rounded-full">
                Out of Stock
              </span>
            </div>
          )}
          {product.featured && (
            <div className="absolute top-2 left-2">
              <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                Featured
              </span>
            </div>
          )}
          {product.stock > 0 && product.stock <= 5 && (
            <div className="absolute top-2 right-2">
              <span className="bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                Only {product.stock} left
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category Badge */}
          <span className={`badge border text-xs ${categoryColors[product.category] || 'bg-slate-600 text-slate-300'}`}>
            {product.category}
          </span>

          {/* Name */}
          <h3 className="text-white font-semibold mt-2 mb-1 line-clamp-2 group-hover:text-blue-400 transition-colors text-sm leading-snug">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">
              {renderStars(product.rating)}
            </div>
            <span className="text-slate-400 text-xs">
              ({product.numReviews?.toLocaleString()})
            </span>
          </div>

          {/* Price & Add to Cart */}
          <div className="flex items-center justify-between">
            <span className="text-white font-bold text-lg">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                inCart
                  ? 'bg-green-600/20 text-green-400 border border-green-600/30 cursor-default'
                  : product.stock === 0
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-600/30'
              }`}
            >
              {inCart ? (
                <>
                  <CheckIcon />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <CartIcon />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
