import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const StarIcon = ({ filled, half }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 ${filled || half ? 'text-yellow-400' : 'text-slate-600'}`} viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

const categoryColors = {
  Electronics: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  Clothing: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Books: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  Home: 'bg-green-500/20 text-green-300 border-green-500/30',
};

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, getItemQuantity, updateQuantity } = useCart();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState('');
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError('Product not found or an error occurred.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setAddedMessage(`${quantity} item${quantity > 1 ? 's' : ''} added to cart!`);
    setTimeout(() => setAddedMessage(''), 3000);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewForm.comment.trim()) {
      setReviewError('Please write a comment');
      return;
    }
    setReviewLoading(true);
    setReviewError('');
    try {
      await axios.post(`/api/products/${id}/reviews`, reviewForm);
      setReviewSuccess('Review submitted successfully!');
      const { data } = await axios.get(`/api/products/${id}`);
      setProduct(data);
      setReviewForm({ rating: 5, comment: '' });
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container-main py-12">
        <div className="animate-pulse">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="skeleton rounded-2xl aspect-square" />
            <div className="space-y-4">
              <div className="skeleton h-6 w-24 rounded" />
              <div className="skeleton h-8 w-full rounded" />
              <div className="skeleton h-8 w-3/4 rounded" />
              <div className="skeleton h-10 w-32 rounded" />
              <div className="skeleton h-24 w-full rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container-main py-20 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-white text-2xl font-bold mb-2">Product Not Found</h2>
        <p className="text-slate-400 mb-6">{error}</p>
        <Link to="/" className="btn-primary">
          Back to Shop
        </Link>
      </div>
    );
  }

  const inCartQuantity = getItemQuantity(product._id);
  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => <StarIcon key={i} filled={i < Math.round(rating)} />);

  return (
    <div className="container-main py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-400 mb-6">
        <Link to="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link to={`/?category=${product.category}`} className="hover:text-white transition-colors">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-slate-300 truncate max-w-xs">{product.name}</span>
      </nav>

      <Link
        to="/"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
      >
        <BackIcon />
        Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        {/* Product Image */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden bg-slate-800 border border-slate-700 aspect-square">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.featured && (
            <div className="absolute top-4 left-4">
              <span className="bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
                Featured
              </span>
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-slate-900/70 rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-xl bg-slate-800 px-6 py-3 rounded-xl border border-slate-700">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-4">
          <span className={`badge border self-start text-sm ${categoryColors[product.category] || ''}`}>
            {product.category}
          </span>

          <h1 className="text-white text-3xl font-bold leading-tight">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-0.5">{renderStars(product.rating)}</div>
            <span className="text-white font-semibold">{product.rating.toFixed(1)}</span>
            <span className="text-slate-400 text-sm">
              ({product.numReviews?.toLocaleString()} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-extrabold text-white">${product.price.toFixed(2)}</span>
            {product.price > 100 && (
              <span className="text-green-400 text-sm font-medium bg-green-400/10 border border-green-400/20 px-2 py-0.5 rounded-full">
                Free Shipping
              </span>
            )}
          </div>

          {/* Stock Status */}
          <div className="flex items-center gap-2">
            {product.stock > 0 ? (
              <>
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-green-400 text-sm font-medium">
                  In Stock ({product.stock} available)
                </span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 bg-red-500 rounded-full" />
                <span className="text-red-400 text-sm font-medium">Out of Stock</span>
              </>
            )}
          </div>

          {/* Short Description */}
          <p className="text-slate-300 leading-relaxed">
            {product.description.slice(0, 200)}
            {product.description.length > 200 ? '...' : ''}
          </p>

          {/* Quantity Selector */}
          {product.stock > 0 && (
            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-sm font-medium">Quantity:</span>
              <div className="flex items-center bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors flex items-center justify-center text-lg font-bold"
                >
                  −
                </button>
                <span className="w-12 text-center text-white font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                  className="w-10 h-10 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors flex items-center justify-center text-lg font-bold disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* Add to Cart Button */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-primary flex-grow text-base py-3"
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            {inCartQuantity > 0 && (
              <Link
                to="/cart"
                className="btn-secondary flex-grow text-center text-base py-3"
              >
                View Cart ({inCartQuantity})
              </Link>
            )}
          </div>

          {/* Success Message */}
          {addedMessage && (
            <div className="bg-green-600/20 border border-green-500/30 text-green-400 px-4 py-3 rounded-xl text-sm font-medium">
              ✓ {addedMessage}
            </div>
          )}

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-700">
            {[
              { icon: '🔒', label: 'Secure Payment' },
              { icon: '🚚', label: 'Fast Delivery' },
              { icon: '↩️', label: 'Easy Returns' },
            ].map((badge) => (
              <div key={badge.label} className="text-center p-3 bg-slate-800 rounded-xl border border-slate-700">
                <div className="text-xl mb-1">{badge.icon}</div>
                <div className="text-slate-400 text-xs">{badge.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12">
        <div className="flex gap-1 border-b border-slate-700 mb-6">
          {['description', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium text-sm capitalize transition-colors ${
                activeTab === tab
                  ? 'text-blue-400 border-b-2 border-blue-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab} {tab === 'reviews' && `(${product.reviews?.length || 0})`}
            </button>
          ))}
        </div>

        {activeTab === 'description' && (
          <div className="prose prose-invert max-w-none">
            <p className="text-slate-300 leading-relaxed text-base">{product.description}</p>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {/* Reviews List */}
            {product.reviews && product.reviews.length > 0 ? (
              <div className="space-y-4">
                {product.reviews.map((review) => (
                  <div key={review._id} className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-white font-semibold">{review.name}</p>
                        <p className="text-slate-500 text-xs">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }, (_, i) => (
                          <StarIcon key={i} filled={i < review.rating} />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-400 text-center py-8">No reviews yet. Be the first to review!</p>
            )}

            {/* Review Form */}
            {isAuthenticated ? (
              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="text-white font-semibold text-lg mb-4">Write a Review</h3>
                {reviewError && (
                  <div className="bg-red-600/20 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-4 text-sm">
                    {reviewError}
                  </div>
                )}
                {reviewSuccess && (
                  <div className="bg-green-600/20 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg mb-4 text-sm">
                    {reviewSuccess}
                  </div>
                )}
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">Rating</label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                          className="transition-transform hover:scale-110"
                        >
                          <StarIcon filled={star <= reviewForm.rating} />
                        </button>
                      ))}
                      <span className="ml-2 text-slate-400 text-sm">{reviewForm.rating}/5</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">Comment</label>
                    <textarea
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      rows={4}
                      placeholder="Share your thoughts about this product..."
                      className="input-field resize-none"
                      required
                    />
                  </div>
                  <button type="submit" disabled={reviewLoading} className="btn-primary">
                    {reviewLoading ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-8 bg-slate-800 rounded-xl border border-slate-700">
                <p className="text-slate-400 mb-3">Sign in to write a review</p>
                <Link to="/login" className="btn-primary text-sm">
                  Sign In
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
