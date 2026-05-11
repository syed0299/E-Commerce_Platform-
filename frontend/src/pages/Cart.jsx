import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { FiTrash2, FiShoppingBag, FiArrowRight, FiMinus, FiPlus } from 'react-icons/fi';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart, fetchCart } = useCartStore();
  const { token } = useAuthStore();

  // Re-sync from backend on every mount (fixes refresh losing cart)
  useEffect(() => {
    if (token) {
      fetchCart(token);
    }
  }, [token]);

  const subtotal = (cart || []).reduce((acc, i) => acc + ((i?.product?.price || 0) * (i?.quantity || 0)), 0);
  const discount  = Math.round(subtotal * 0.1);
  const delivery  = subtotal > 999 ? 0 : 99;
  const total     = subtotal - discount + delivery;

  if (!cart || cart.length === 0) return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 pt-32 pb-24 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 rounded-3xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-6">
          <FiShoppingBag className="w-10 h-10 text-slate-500" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
        <p className="text-slate-400 mb-8">Add some products to get started</p>
        <Link to="/products" className="btn-primary px-8 py-3 rounded-2xl">
          Browse Products <FiArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <Footer />
    </div>
  );

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-28 pb-24">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">Cart</h1>
            <p className="text-slate-400 mt-1">{cart.length} item{cart.length !== 1 ? 's' : ''}</p>
          </div>
          <button onClick={clearCart} className="btn-danger text-sm">
            <FiTrash2 className="w-4 h-4" /> Clear All
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {(cart || []).map((item, idx) => {
              if (!item?.product) return null; // Safe guard against broken items
              return (
              <div key={item.product?.id || `fallback-${idx}`}
                className="card p-4 flex gap-4 items-center animate-slide-up"
                style={{ animationDelay: `${idx * 60}ms` }}>

                <img
                  src={item.product?.imageUrl?.startsWith('http') ? item.product.imageUrl : `https://picsum.photos/seed/${item.product?.id || 1}/120/120`}
                  onError={e => { e.target.src = `https://picsum.photos/seed/${item.product?.id || 1}/120/120`; }}
                  alt={item.product?.name || 'Product'}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-700"
                />

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white text-sm mb-0.5 truncate">{item.product?.name || 'Unknown'}</h3>
                  <p className="text-slate-500 text-xs mb-3">{item.product?.category?.name || 'Uncategorized'}</p>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product?.id, (item.quantity || 1) - 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                        <FiMinus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center text-white text-sm font-semibold">{item.quantity || 1}</span>
                      <button
                        onClick={() => updateQuantity(item.product?.id, (item.quantity || 1) + 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                        <FiPlus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product?.id)}
                      className="text-red-400/60 hover:text-red-400 transition-colors p-1.5 rounded-lg hover:bg-red-500/10">
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-white font-bold text-base">
                    ₹{((item.product?.price || 0) * (item.quantity || 1)).toLocaleString('en-IN')}
                  </p>
                  <p className="text-slate-500 text-xs mt-0.5">₹{item.product?.price?.toLocaleString('en-IN') || 0} each</p>
                </div>
              </div>
            )})}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="card-glass p-6 sticky top-24">
              <h2 className="text-lg font-bold text-white mb-5">Order Summary</h2>
              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Subtotal</span>
                  <span className="text-white">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Discount (10%)</span>
                  <span className="text-green-400">−₹{discount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Delivery</span>
                  <span className={delivery === 0 ? 'text-green-400' : 'text-white'}>
                    {delivery === 0 ? 'Free' : `₹${delivery}`}
                  </span>
                </div>
                <div className="gradient-divider my-2" />
                <div className="flex justify-between">
                  <span className="text-white font-bold">Total</span>
                  <span className="text-white font-bold text-xl">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {delivery > 0 && (
                <p className="text-xs text-slate-500 mb-4">
                  Add ₹{(999 - subtotal).toFixed(0)} more for free delivery
                </p>
              )}

              <button onClick={() => navigate('/checkout')} className="btn-primary w-full py-4 rounded-2xl text-base">
                Proceed to Checkout <FiArrowRight className="w-4 h-4" />
              </button>
              <Link to="/products" className="btn-ghost w-full mt-3 text-center py-2.5 rounded-xl text-sm block">
                Continue Shopping
              </Link>
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
