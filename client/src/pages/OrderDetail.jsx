import { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import axios from 'axios';

const statusConfig = {
  pending: {
    label: 'Pending',
    color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    icon: '⏳',
    description: 'Your order has been placed',
  },
  processing: {
    label: 'Processing',
    color: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    icon: '⚙️',
    description: 'Your order is being prepared',
  },
  shipped: {
    label: 'Shipped',
    color: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    icon: '🚚',
    description: 'Your order is on its way',
  },
  delivered: {
    label: 'Delivered',
    color: 'bg-green-500/20 text-green-300 border-green-500/30',
    icon: '✅',
    description: 'Your order has been delivered',
  },
  cancelled: {
    label: 'Cancelled',
    color: 'bg-red-500/20 text-red-300 border-red-500/30',
    icon: '❌',
    description: 'Your order was cancelled',
  },
};

const STEPS = ['pending', 'processing', 'shipped', 'delivered'];

export default function OrderDetail() {
  const { id } = useParams();
  const location = useLocation();
  const isSuccess = location.state?.success;

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(`/api/orders/${id}`);
        setOrder(data);
      } catch (err) {
        setError('Order not found or access denied.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="container-main py-8 animate-pulse">
        <div className="skeleton h-8 w-48 rounded mb-4" />
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {[1, 2].map((i) => <div key={i} className="skeleton h-32 rounded-xl" />)}
          </div>
          <div className="skeleton h-64 rounded-xl" />
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container-main py-20 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-white text-2xl font-bold mb-2">Order Not Found</h2>
        <p className="text-slate-400 mb-6">{error}</p>
        <Link to="/orders" className="btn-primary">View All Orders</Link>
      </div>
    );
  }

  const status = statusConfig[order.status] || statusConfig.pending;
  const currentStepIndex = STEPS.indexOf(order.status);

  return (
    <div className="container-main py-8">
      {/* Success Banner */}
      {isSuccess && (
        <div className="bg-green-600/20 border border-green-500/30 rounded-xl px-6 py-4 mb-6 flex items-center gap-3">
          <span className="text-2xl">🎉</span>
          <div>
            <p className="text-green-400 font-semibold">Order Placed Successfully!</p>
            <p className="text-green-300/80 text-sm">
              Thank you for your purchase. You&apos;ll receive a confirmation soon.
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <Link to="/orders" className="text-blue-400 hover:text-blue-300 text-sm mb-2 block">
            ← Back to Orders
          </Link>
          <h1 className="section-title">Order Details</h1>
          <p className="text-slate-400 text-sm">
            Order #{order._id.slice(-8).toUpperCase()} ·{' '}
            {new Date(order.createdAt).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        <span className={`badge border text-sm px-3 py-1.5 ${status.color}`}>
          {status.icon} {status.label}
        </span>
      </div>

      {/* Progress Tracker */}
      {order.status !== 'cancelled' && (
        <div className="card p-5 mb-6">
          <div className="flex items-center justify-between">
            {STEPS.map((step, index) => {
              const s = statusConfig[step];
              const isCompleted = currentStepIndex > index;
              const isCurrent = currentStepIndex === index;
              return (
                <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all ${
                        isCompleted
                          ? 'bg-green-600 text-white'
                          : isCurrent
                          ? 'bg-blue-600 text-white ring-4 ring-blue-600/30'
                          : 'bg-slate-700 text-slate-500'
                      }`}
                    >
                      {isCompleted ? '✓' : s.icon}
                    </div>
                    <p
                      className={`text-xs mt-1.5 font-medium ${
                        isCompleted || isCurrent ? 'text-white' : 'text-slate-500'
                      }`}
                    >
                      {s.label}
                    </p>
                    <p className="text-slate-600 text-xs hidden sm:block text-center">
                      {s.description}
                    </p>
                  </div>
                  {index < STEPS.length - 1 && (
                    <div
                      className={`h-0.5 flex-grow mx-2 transition-all ${
                        currentStepIndex > index ? 'bg-green-600' : 'bg-slate-700'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Items & Shipping */}
        <div className="lg:col-span-2 space-y-5">
          {/* Order Items */}
          <div className="card p-5">
            <h2 className="text-white font-semibold text-lg mb-4">
              Items ({order.items.length})
            </h2>
            <div className="space-y-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex gap-4 pb-4 border-b border-slate-700 last:border-0 last:pb-0">
                  <Link to={`/product/${item.product}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-xl bg-slate-700"
                    />
                  </Link>
                  <div className="flex-grow">
                    <Link
                      to={`/product/${item.product}`}
                      className="text-white font-medium hover:text-blue-400 transition-colors"
                    >
                      {item.name}
                    </Link>
                    <p className="text-slate-400 text-sm mt-0.5">
                      Qty: {item.quantity} · ${item.price.toFixed(2)} each
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Address */}
          <div className="card p-5">
            <h2 className="text-white font-semibold text-lg mb-3">Shipping Address</h2>
            <div className="text-slate-300 space-y-1 text-sm">
              <p className="text-white font-medium">{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.street}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                {order.shippingAddress.zipCode}
              </p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>

          {/* Payment Info */}
          <div className="card p-5">
            <h2 className="text-white font-semibold text-lg mb-3">Payment Info</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Method</span>
                <span className="text-white capitalize">
                  {order.paymentMethod || 'Stripe'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status</span>
                <span className={order.isPaid ? 'text-green-400 font-medium' : 'text-yellow-400'}>
                  {order.isPaid ? '✓ Paid' : 'Pending'}
                </span>
              </div>
              {order.stripePaymentIntentId && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Transaction ID</span>
                  <span className="text-slate-300 font-mono text-xs">
                    {order.stripePaymentIntentId.slice(-16)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div>
          <div className="card p-5 sticky top-24">
            <h2 className="text-white font-semibold text-lg mb-4">Order Summary</h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Shipping</span>
                <span className={order.shippingPrice === 0 ? 'text-green-400' : ''}>
                  {order.shippingPrice === 0 ? 'FREE' : `$${order.shippingPrice.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Tax</span>
                <span>${order.taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white font-bold text-base pt-2.5 border-t border-slate-700">
                <span>Total</span>
                <span>${order.totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <Link to="/orders" className="btn-secondary block text-center text-sm">
                All Orders
              </Link>
              <Link to="/" className="btn-outline block text-center text-sm">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
