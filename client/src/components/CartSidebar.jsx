import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const MinusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
  </svg>
);

const EmptyCartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

export default function CartSidebar() {
  const {
    items,
    isSidebarOpen,
    toggleSidebar,
    removeFromCart,
    updateQuantity,
    itemCount,
    subtotal,
    shippingPrice,
    taxPrice,
    total,
  } = useCart();

  // Close sidebar on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isSidebarOpen) {
        toggleSidebar(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isSidebarOpen, toggleSidebar]);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isSidebarOpen]);

  return (
    <>
      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={() => toggleSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 h-full w-full sm:w-96 z-50 bg-slate-900 border-l border-slate-700 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700">
          <div>
            <h2 className="text-white font-bold text-lg">Shopping Cart</h2>
            <p className="text-slate-400 text-sm">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
          </div>
          <button
            onClick={() => toggleSidebar(false)}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-all"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-grow overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <EmptyCartIcon />
              <div>
                <p className="text-white font-medium mb-1">Your cart is empty</p>
                <p className="text-slate-400 text-sm">Add some products to get started!</p>
              </div>
              <Link
                to="/"
                onClick={() => toggleSidebar(false)}
                className="btn-primary text-sm px-6"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item._id} className="flex gap-3 bg-slate-800 rounded-xl p-3 border border-slate-700">
                  {/* Image */}
                  <Link
                    to={`/product/${item._id}`}
                    onClick={() => toggleSidebar(false)}
                    className="flex-shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg bg-slate-700"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex-grow min-w-0">
                    <Link
                      to={`/product/${item._id}`}
                      onClick={() => toggleSidebar(false)}
                      className="text-white text-sm font-medium hover:text-blue-400 transition-colors line-clamp-2 leading-tight"
                    >
                      {item.name}
                    </Link>
                    <p className="text-blue-400 font-semibold text-sm mt-1">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                    {/* Quantity & Remove */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center bg-slate-700 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          className="px-2 py-1 text-slate-300 hover:text-white hover:bg-slate-600 transition-colors"
                        >
                          <MinusIcon />
                        </button>
                        <span className="px-2 py-1 text-white font-medium text-sm min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          disabled={item.quantity >= item.stock}
                          className="px-2 py-1 text-slate-300 hover:text-white hover:bg-slate-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <PlusIcon />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer / Order Summary */}
        {items.length > 0 && (
          <div className="border-t border-slate-700 px-5 py-4 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span className={shippingPrice === 0 ? 'text-green-400' : ''}>
                  {shippingPrice === 0 ? 'Free' : `$${shippingPrice.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Tax (8%)</span>
                <span>${taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white font-bold text-base pt-2 border-t border-slate-700">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {subtotal < 100 && (
              <p className="text-xs text-slate-400 bg-slate-800 rounded-lg p-2 text-center">
                Add ${(100 - subtotal).toFixed(2)} more for free shipping!
              </p>
            )}

            <div className="flex flex-col gap-2">
              <Link
                to="/checkout"
                onClick={() => toggleSidebar(false)}
                className="btn-primary text-center text-sm"
              >
                Proceed to Checkout
              </Link>
              <Link
                to="/cart"
                onClick={() => toggleSidebar(false)}
                className="btn-secondary text-center text-sm"
              >
                View Full Cart
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
