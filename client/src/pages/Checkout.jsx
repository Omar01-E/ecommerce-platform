import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

// We load the Stripe key lazily
let stripePromise;
const getStripe = (key) => {
  if (!stripePromise) {
    stripePromise = loadStripe(key);
  }
  return stripePromise;
};

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: '#f1f5f9',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSmoothing: 'antialiased',
      fontSize: '16px',
      '::placeholder': {
        color: '#94a3b8',
      },
    },
    invalid: {
      color: '#f87171',
      iconColor: '#f87171',
    },
  },
};

function CheckoutForm({ items, subtotal, shippingPrice, taxPrice, total }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const { user } = useAuth();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [cardComplete, setCardComplete] = useState(false);

  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
  });

  const handleAddressChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    const { fullName, street, city, state, zipCode } = shippingAddress;
    if (!fullName || !street || !city || !state || !zipCode) {
      setError('Please fill in all address fields');
      return;
    }
    setError('');
    setStep(2);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError('');

    try {
      // Create payment intent on server
      const { data } = await axios.post('/api/payment/create-payment-intent', {
        amount: total,
      });

      // Confirm payment with Stripe
      const cardElement = elements.getElement(CardElement);
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(
        data.clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: shippingAddress.fullName,
              email: user.email,
            },
          },
        }
      );

      if (stripeError) {
        setError(stripeError.message);
        setProcessing(false);
        return;
      }

      if (paymentIntent.status === 'succeeded') {
        // Create order in database
        const orderItems = items.map((item) => ({
          product: item._id,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
        }));

        const { data: order } = await axios.post('/api/orders', {
          items: orderItems,
          shippingAddress,
          paymentMethod: 'stripe',
          stripePaymentIntentId: paymentIntent.id,
        });

        clearCart();
        navigate(`/orders/${order._id}`, {
          state: { success: true },
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  return (
    <div className="container-main py-8">
      {/* Header */}
      <div className="mb-8">
        <Link to="/cart" className="text-blue-400 hover:text-blue-300 text-sm flex items-center gap-1 mb-4">
          ← Back to Cart
        </Link>
        <h1 className="section-title">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-2 mt-4">
          {[
            { num: 1, label: 'Shipping' },
            { num: 2, label: 'Payment' },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center gap-2">
              <div
                className={`flex items-center justify-center w-7 h-7 rounded-full text-sm font-bold transition-all ${
                  step >= s.num
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-400'
                }`}
              >
                {step > s.num ? '✓' : s.num}
              </div>
              <span className={`text-sm font-medium ${step >= s.num ? 'text-white' : 'text-slate-500'}`}>
                {s.label}
              </span>
              {i < 1 && <div className={`w-12 h-0.5 mx-1 ${step > s.num ? 'bg-blue-600' : 'bg-slate-700'}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Form */}
        <div className="lg:col-span-2">
          {/* Error */}
          {error && (
            <div className="bg-red-600/20 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl mb-6 text-sm">
              {error}
            </div>
          )}

          {/* Step 1: Shipping */}
          {step === 1 && (
            <div className="card p-6">
              <h2 className="text-white font-bold text-xl mb-5 flex items-center gap-2">
                <span className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center text-sm">1</span>
                Shipping Address
              </h2>
              <form onSubmit={handleAddressSubmit} className="space-y-4">
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={shippingAddress.fullName}
                    onChange={handleAddressChange}
                    placeholder="John Doe"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">Street Address</label>
                  <input
                    type="text"
                    name="street"
                    value={shippingAddress.street}
                    onChange={handleAddressChange}
                    placeholder="123 Main Street, Apt 4B"
                    className="input-field"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={shippingAddress.city}
                      onChange={handleAddressChange}
                      placeholder="New York"
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">State</label>
                    <input
                      type="text"
                      name="state"
                      value={shippingAddress.state}
                      onChange={handleAddressChange}
                      placeholder="NY"
                      className="input-field"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">ZIP Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={shippingAddress.zipCode}
                      onChange={handleAddressChange}
                      placeholder="10001"
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">Country</label>
                    <select
                      name="country"
                      value={shippingAddress.country}
                      onChange={handleAddressChange}
                      className="input-field cursor-pointer"
                    >
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="FR">France</option>
                      <option value="DE">Germany</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full py-3 mt-2">
                  Continue to Payment
                </button>
              </form>
            </div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <div className="card p-6">
              <h2 className="text-white font-bold text-xl mb-5 flex items-center gap-2">
                <span className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center text-sm">2</span>
                Payment Details
              </h2>

              {/* Shipping Summary */}
              <div className="bg-slate-700/50 rounded-xl p-4 mb-5 border border-slate-600">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-slate-400 text-xs mb-1">Shipping to:</p>
                    <p className="text-white font-medium">{shippingAddress.fullName}</p>
                    <p className="text-slate-300 text-sm">
                      {shippingAddress.street}, {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-blue-400 hover:text-blue-300 text-sm transition-colors"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <form onSubmit={handlePaymentSubmit} className="space-y-5">
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">Card Details</label>
                  <div className="bg-slate-700 border border-slate-600 rounded-xl p-4">
                    <CardElement
                      options={CARD_ELEMENT_OPTIONS}
                      onChange={(e) => setCardComplete(e.complete)}
                    />
                  </div>
                  <p className="text-slate-500 text-xs mt-2">
                    Test card: 4242 4242 4242 4242 · Any future date · Any CVC
                  </p>
                </div>

                <div className="bg-slate-700/30 rounded-xl p-4 flex items-center gap-3">
                  <span className="text-2xl">🔒</span>
                  <div>
                    <p className="text-white text-sm font-medium">Secured by Stripe</p>
                    <p className="text-slate-400 text-xs">Your payment info is encrypted and secure</p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!stripe || processing || !cardComplete}
                  className="btn-primary w-full py-3 text-base"
                >
                  {processing ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing Payment...
                    </span>
                  ) : (
                    `Pay $${total.toFixed(2)}`
                  )}
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div>
          <div className="card p-5 sticky top-24">
            <h3 className="text-white font-bold text-lg mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {items.map((item) => (
                <div key={item._id} className="flex gap-3">
                  <div className="relative flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg bg-slate-700"
                    />
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-white text-sm font-medium line-clamp-1">{item.name}</p>
                    <p className="text-slate-400 text-xs">${item.price.toFixed(2)} each</p>
                  </div>
                  <p className="text-white text-sm font-semibold flex-shrink-0">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-700 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Shipping</span>
                <span className={shippingPrice === 0 ? 'text-green-400' : ''}>
                  {shippingPrice === 0 ? 'FREE' : `$${shippingPrice.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Tax (8%)</span>
                <span>${taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white font-bold text-base pt-2 border-t border-slate-700">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Checkout() {
  const { items, subtotal, shippingPrice, taxPrice, total } = useCart();
  const navigate = useNavigate();
  const [stripeKey, setStripeKey] = useState(null);
  const [stripeInstance, setStripeInstance] = useState(null);
  const [keyError, setKeyError] = useState('');

  useEffect(() => {
    if (items.length === 0) {
      navigate('/cart');
      return;
    }

    // Fetch Stripe publishable key
    axios
      .get('/api/payment/config')
      .then(({ data }) => {
        const key = data.publishableKey;
        setStripeKey(key);
        if (key && key !== 'pk_test_placeholder') {
          setStripeInstance(getStripe(key));
        }
      })
      .catch(() => setKeyError('Payment configuration error'));
  }, [items, navigate]);

  if (keyError) {
    return (
      <div className="container-main py-20 text-center">
        <p className="text-red-400 mb-4">{keyError}</p>
        <Link to="/cart" className="btn-primary">Back to Cart</Link>
      </div>
    );
  }

  if (!stripeKey) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // If key is placeholder, show a mock checkout
  if (stripeKey === 'pk_test_placeholder' || !stripeInstance) {
    return (
      <div className="container-main py-8">
        <div className="max-w-2xl mx-auto">
          <div className="card p-8 text-center">
            <div className="text-5xl mb-4">💳</div>
            <h2 className="text-white text-2xl font-bold mb-2">Stripe Not Configured</h2>
            <p className="text-slate-400 mb-4">
              To enable real payments, add your Stripe publishable and secret keys to the{' '}
              <code className="bg-slate-700 px-2 py-0.5 rounded text-blue-300">.env</code> file.
            </p>
            <div className="bg-slate-700 rounded-xl p-4 text-left font-mono text-sm mb-6">
              <p className="text-green-400">STRIPE_SECRET_KEY=sk_test_your_key</p>
              <p className="text-green-400">STRIPE_PUBLISHABLE_KEY=pk_test_your_key</p>
            </div>
            <div className="flex gap-3 justify-center">
              <Link to="/cart" className="btn-secondary">Back to Cart</Link>
              <a
                href="https://stripe.com/docs/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Get Stripe Keys
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Elements stripe={stripeInstance}>
      <CheckoutForm
        items={items}
        subtotal={subtotal}
        shippingPrice={shippingPrice}
        taxPrice={taxPrice}
        total={total}
      />
    </Elements>
  );
}
