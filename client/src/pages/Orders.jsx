import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
  processing: { label: 'Processing', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  shipped: { label: 'Shipped', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
  delivered: { label: 'Delivered', color: 'bg-green-500/20 text-green-300 border-green-500/30' },
  cancelled: { label: 'Cancelled', color: 'bg-red-500/20 text-red-300 border-red-500/30' },
};

function OrderSkeleton() {
  return (
    <div className="card p-5 animate-pulse">
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-2">
          <div className="skeleton h-4 w-32 rounded" />
          <div className="skeleton h-3 w-24 rounded" />
        </div>
        <div className="skeleton h-6 w-20 rounded-full" />
      </div>
      <div className="flex gap-2 mb-4">
        {[1, 2].map((i) => (
          <div key={i} className="skeleton w-12 h-12 rounded-lg" />
        ))}
      </div>
      <div className="flex justify-between items-center">
        <div className="skeleton h-4 w-20 rounded" />
        <div className="skeleton h-8 w-24 rounded-lg" />
      </div>
    </div>
  );
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get('/api/orders/mine');
        setOrders(data);
      } catch (err) {
        setError('Failed to load orders. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="container-main py-8">
      <div className="mb-8">
        <h1 className="section-title">Order History</h1>
        <p className="text-slate-400">Track and manage your orders</p>
      </div>

      {loading && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => <OrderSkeleton key={i} />)}
        </div>
      )}

      {error && (
        <div className="text-center py-12">
          <p className="text-red-400 mb-4">{error}</p>
          <button onClick={() => window.location.reload()} className="btn-primary">
            Retry
          </button>
        </div>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="text-white text-xl font-semibold mb-2">No orders yet</h3>
          <p className="text-slate-400 mb-6">
            Looks like you haven&apos;t placed any orders. Start shopping!
          </p>
          <Link to="/" className="btn-primary px-8">
            Browse Products
          </Link>
        </div>
      )}

      {!loading && !error && orders.length > 0 && (
        <div className="space-y-4">
          {orders.map((order) => {
            const status = statusConfig[order.status] || statusConfig.pending;
            return (
              <div key={order._id} className="card p-5 hover:border-slate-500 transition-all">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-white font-semibold text-sm">
                        Order #{order._id.slice(-8).toUpperCase()}
                      </p>
                      <span className={`badge border ${status.color}`}>
                        {status.label}
                      </span>
                      {order.isPaid && (
                        <span className="badge border bg-green-500/10 text-green-400 border-green-500/30">
                          Paid
                        </span>
                      )}
                    </div>
                    <p className="text-slate-400 text-xs mt-1">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">${order.totalPrice.toFixed(2)}</p>
                    <p className="text-slate-400 text-xs">
                      {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                </div>

                {/* Product Images */}
                <div className="flex items-center gap-2 mb-4">
                  {order.items.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded-xl bg-slate-700 border border-slate-600"
                      />
                      {item.quantity > 1 && (
                        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                          {item.quantity}
                        </span>
                      )}
                    </div>
                  ))}
                  {order.items.length > 4 && (
                    <div className="w-14 h-14 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center">
                      <span className="text-slate-400 text-xs font-medium">
                        +{order.items.length - 4}
                      </span>
                    </div>
                  )}
                  <div className="ml-2">
                    <p className="text-slate-300 text-sm font-medium line-clamp-1">
                      {order.items[0]?.name}
                      {order.items.length > 1 && ` and ${order.items.length - 1} more`}
                    </p>
                    <p className="text-slate-500 text-xs mt-0.5">
                      Ships to: {order.shippingAddress.city}, {order.shippingAddress.state}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                  <div className="text-xs text-slate-500">
                    {order.isPaid
                      ? `Paid on ${new Date(order.paidAt).toLocaleDateString()}`
                      : 'Payment pending'}
                  </div>
                  <Link
                    to={`/orders/${order._id}`}
                    className="btn-secondary text-sm py-1.5 px-4"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
