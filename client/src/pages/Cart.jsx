import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const EmptyCartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

export default function Cart() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    itemCount,
    subtotal,
    shippingPrice,
    taxPrice,
    total,
  } = useCart();
  const { isAuthenticated } = useAuth();

  if (items.length === 0) {
    return (
      <div className="container-main py-20 text-center">
        <EmptyCartIcon />
        <h2 className="text-white text-2xl font-bold mt-6 mb-2">Your cart is empty</h2>
        <p className="text-slate-400 mb-8">Looks like you haven&apos;t added any items yet.</p>
        <Link to="/" className="btn-primary text-base px-8">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container-main py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="section-title">Shopping Cart</h1>
          <p className="text-slate-400 text-sm">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
        </div>
        <button
          onClick={clearCart}
          className="text-red-400 hover:text-red-300 text-sm flex items-center gap-1.5 hover:bg-red-400/10 px-3 py-2 rounded-lg transition-all"
        >
          <TrashIcon />
          Clear Cart
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item._id} className="card p-4 flex gap-4">
              {/* Image */}
              <Link to={`/product/${item._id}`} className="flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg bg-slate-700"
                />
              </Link>

              {/* Details */}
              <div className="flex-grow">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <Link
                      to={`/product/${item._id}`}
                      className="text-white font-semibold hover:text-blue-400 transition-colors"
                    >
                      {item.name}
                    </Link>
                    <p className="text-slate-400 text-sm mt-0.5">{item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <p className="text-slate-500 text-xs">${item.price.toFixed(2)} each</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                  {/* Quantity Controls */}
                  <div className="flex items-center bg-slate-700 rounded-xl overflow-hidden border border-slate-600">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="w-9 h-9 text-slate-300 hover:text-white hover:bg-slate-600 transition-colors flex items-center justify-center font-bold"
                    >
                      −
                    </button>
                    <span className="w-10 text-center text-white font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}
                      className="w-9 h-9 text-slate-300 hover:text-white hover:bg-slate-600 transition-colors flex items-center justify-center font-bold disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="flex items-center gap-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 px-3 py-2 rounded-lg text-sm transition-all"
                  >
                    <TrashIcon />
                    Remove
                  </button>
                </div>

                {/* Stock Warning */}
                {item.stock <= 5 && item.stock > 0 && (
                  <p className="text-orange-400 text-xs mt-2">
                    Only {item.stock} left in stock!
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-white font-bold text-xl mb-5">Order Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal ({itemCount} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Shipping</span>
                <span className={shippingPrice === 0 ? 'text-green-400 font-medium' : ''}>
                  {shippingPrice === 0 ? 'FREE' : `$${shippingPrice.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Tax (8%)</span>
                <span>${taxPrice.toFixed(2)}</span>
              </div>
              <div className="border-t border-slate-700 pt-3 flex justify-between text-white font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {subtotal < 100 && (
              <div className="mt-4 bg-blue-600/10 border border-blue-600/20 rounded-xl p-3 text-center">
                <p className="text-blue-300 text-xs">
                  Add <span className="font-bold">${(100 - subtotal).toFixed(2)}</span> more for{' '}
                  <span className="font-bold text-green-400">FREE shipping!</span>
                </p>
                <div className="mt-2 bg-slate-700 rounded-full h-1.5">
                  <div
                    className="bg-blue-500 h-1.5 rounded-full transition-all"
                    style={{ width: `${Math.min((subtotal / 100) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}

            <div className="mt-5 space-y-3">
              {isAuthenticated ? (
                <Link to="/checkout" className="btn-primary block text-center">
                  Proceed to Checkout
                </Link>
              ) : (
                <>
                  <Link to="/login" className="btn-primary block text-center">
                    Sign In to Checkout
                  </Link>
                  <p className="text-slate-500 text-xs text-center">
                    Don&apos;t have an account?{' '}
                    <Link to="/register" className="text-blue-400 hover:text-blue-300">
                      Register
                    </Link>
                  </p>
                </>
              )}
              <Link to="/" className="btn-secondary block text-center">
                Continue Shopping
              </Link>
            </div>

            {/* Security note */}
            <div className="mt-4 flex items-center justify-center gap-2 text-slate-500 text-xs">
              <span>🔒</span>
              <span>Secured by Stripe — 100% safe checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
