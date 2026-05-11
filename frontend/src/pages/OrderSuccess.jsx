import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { FiCheckCircle, FiPackage, FiArrowRight } from 'react-icons/fi';

export default function OrderSuccess() {
  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
        
        {/* Animated success ring */}
        <div className="relative mb-8">
          <div className="absolute inset-0 rounded-full bg-green-500/20 animate-ping" style={{ animationDuration: '2s' }} />
          <div className="relative w-28 h-28 rounded-full bg-green-500/10 border-2 border-green-500/40 flex items-center justify-center">
            <FiCheckCircle className="w-14 h-14 text-green-400" />
          </div>
        </div>

        {/* Content */}
        <div className="animate-slide-up">
          <span className="badge-green text-sm mb-4 inline-block">Order Confirmed!</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            You're all set! 🎉
          </h1>
          <p className="text-slate-400 text-lg max-w-md mx-auto mb-8">
            Your order has been placed successfully. We'll notify you once it's on its way.
          </p>

          {/* Details card */}
          <div className="card-glass p-6 max-w-sm mx-auto mb-8 text-left space-y-3">
            {[
              ['Order Status', 'Processing'],
              ['Estimated Delivery', '3–5 Business Days'],
              ['Payment', 'Confirmed'],
            ].map(([label, val]) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-slate-400">{label}</span>
                <span className="text-white font-semibold">{val}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/dashboard" className="btn-primary px-8 py-3 rounded-2xl">
              <FiPackage className="w-4 h-4" /> Track Orders
            </Link>
            <Link to="/products" className="btn-secondary px-8 py-3 rounded-2xl">
              Continue Shopping <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
