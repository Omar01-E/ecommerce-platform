import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-700/50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SN</span>
              </div>
              <span className="text-xl font-bold text-white">
                Shop<span className="text-blue-400">Nova</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your premier destination for quality products across electronics, clothing, books, and home essentials.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-white font-semibold mb-4">Shop</h3>
            <ul className="space-y-2">
              {['Electronics', 'Clothing', 'Books', 'Home'].map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/?category=${cat}`}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-white font-semibold mb-4">Account</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/login" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Order History
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Info</h3>
            <ul className="space-y-2">
              <li className="text-slate-400 text-sm">Free shipping on orders over $100</li>
              <li className="text-slate-400 text-sm">8% tax on all purchases</li>
              <li className="text-slate-400 text-sm">Secure Stripe payments</li>
              <li className="flex items-center gap-2 mt-4">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-green-400 text-sm font-medium">All systems operational</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700/50 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-sm">
            &copy; {currentYear} Omar's Store. All rights reserved.
          </p>
          <p className="text-slate-400 text-sm font-medium">
            Done by:{' '}
            <span className="text-blue-400 font-semibold">Omar El akrae</span>
          </p>
          <div className="flex items-center gap-2">
            <span className="text-slate-500 text-xs">Secured by</span>
            <span className="text-slate-300 text-xs font-semibold bg-slate-700 px-2 py-0.5 rounded">
              Stripe
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
