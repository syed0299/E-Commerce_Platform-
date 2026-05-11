import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { FiMapPin, FiCreditCard, FiSmartphone, FiPackage, FiChevronRight } from 'react-icons/fi';

const API = 'http://localhost:5757';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState('');
  const [payMethod, setPayMethod] = useState('CASH_ON_DELIVERY');
  const [upiId, setUpiId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const subtotal = cart.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
  const discount = subtotal * 0.1;
  const total = subtotal - discount + (subtotal > 999 ? 0 : 99);

    const handleOrder = async () => {
    if (!address.trim()) { setError('Please enter a shipping address'); return; }
    if (payMethod === 'UPI' && !upiId.trim()) { setError('Please enter your UPI ID'); return; }
    setLoading(true); setError('');
    try {
      // Sync local cart to backend first!
      const cartItems = cart.filter(i => i.product?.id).map(item => ({
        productId: item.product.id,
        quantity: item.quantity
      }));
      await axios.post(`${API}/api/cart/sync`, cartItems);

      // Now checkout which creates order from backend cart
      await axios.post(`${API}/api/orders`, {
        paymentMethod: payMethod,
        upiId: payMethod === 'UPI' ? upiId : null,
        shippingAddress: address,
      });
      clearCart();
      navigate('/order-success');
    } catch (e) {
      const errData = e.response?.data;
      const errorMessage = typeof errData === 'string' 
          ? errData 
          : (errData?.message || 'Order failed. Please try again.');
      setError(errorMessage);
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 pt-28 pb-24">
        <h1 className="text-4xl font-extrabold text-white tracking-tight mb-10">Checkout</h1>

        {/* Step Indicator */}
        <div className="flex items-center gap-3 mb-10">
          {['Delivery', 'Payment', 'Review'].map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all
                ${step === i + 1 ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25' : step > i + 1 ? 'bg-green-500/20 text-green-400' : 'bg-slate-800 text-slate-500'}`}>
                <span>{i + 1}</span>
                <span className="hidden sm:inline">{s}</span>
              </div>
              {i < 2 && <FiChevronRight className="text-slate-600 w-4 h-4" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">

            {/* Step 1 – Address */}
            {step === 1 && (
              <div className="card p-6 animate-slide-up">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center">
                    <FiMapPin className="w-5 h-5 text-brand-400" />
                  </div>
                  <h2 className="text-lg font-bold text-white">Delivery Address</h2>
                </div>
                <textarea
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  rows={4}
                  placeholder="Enter your full address including street, city, state, and PIN code…"
                  className="input-field resize-none mb-4"
                />
                <button onClick={() => { if (!address.trim()) { setError('Please enter address'); return; } setError(''); setStep(2); }}
                  className="btn-primary w-full py-3.5 rounded-2xl">
                  Continue to Payment <FiChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Step 2 – Payment */}
            {step === 2 && (
              <div className="card p-6 animate-slide-up">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center">
                    <FiCreditCard className="w-5 h-5 text-brand-400" />
                  </div>
                  <h2 className="text-lg font-bold text-white">Payment Method</h2>
                </div>

                <div className="space-y-3 mb-6">
                  {[
                    { id: 'UPI', label: 'UPI Payment', sub: 'Pay instantly with any UPI app', icon: FiSmartphone },
                    { id: 'CASH_ON_DELIVERY', label: 'Cash on Delivery', sub: 'Pay when you receive', icon: FiPackage },
                  ].map(({ id, label, sub, icon: Icon }) => (
                    <label key={id} className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200
                      ${payMethod === id ? 'border-brand-500/60 bg-brand-500/5' : 'border-slate-700/60 hover:border-slate-600'}`}>
                      <input type="radio" value={id} checked={payMethod === id} onChange={e => setPayMethod(e.target.value)} className="accent-brand-500 w-4 h-4" />
                      <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-brand-400" />
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{label}</p>
                        <p className="text-slate-500 text-xs">{sub}</p>
                      </div>
                      {payMethod === id && <span className="ml-auto badge-brand text-xs">Selected</span>}
                    </label>
                  ))}
                </div>

                {payMethod === 'UPI' && (
                  <div className="mb-6 animate-slide-up">
                    <label className="text-sm font-medium text-slate-300 mb-2 block">UPI ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={e => setUpiId(e.target.value)}
                      placeholder="yourname@upi"
                      className="input-field"
                    />
                    <p className="text-xs text-slate-500 mt-1">Example: username@paytm, username@gpay</p>
                  </div>
                )}

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1 py-3.5 rounded-2xl">Back</button>
                  <button onClick={() => { if (payMethod === 'UPI' && !upiId.trim()) { setError('Enter UPI ID'); return; } setError(''); setStep(3); }}
                    className="btn-primary flex-1 py-3.5 rounded-2xl">Review Order <FiChevronRight className="w-4 h-4" /></button>
                </div>
              </div>
            )}

            {/* Step 3 – Review */}
            {step === 3 && (
              <div className="card p-6 animate-slide-up">
                <h2 className="text-lg font-bold text-white mb-5">Order Review</h2>
                <div className="space-y-3 mb-5 max-h-64 overflow-y-auto custom-scroll pr-1">
                  {cart.map(item => (
                    <div key={item.product.id} className="flex items-center gap-3 py-2 border-b border-slate-800">
                      <img 
                        src={item.product?.imageUrl?.startsWith('http') ? item.product.imageUrl : `https://picsum.photos/seed/${item.product?.id || 1}/60/60`}
                        onError={e => { e.target.src = `https://picsum.photos/seed/${item.product?.id || 1}/60/60`; }}
                        className="w-12 h-12 rounded-xl object-cover" 
                        alt={item.product?.name || 'Product'} 
                      />
                      <div className="flex-1">
                        <p className="text-sm text-white font-medium">{item.product.name}</p>
                        <p className="text-xs text-slate-500">× {item.quantity}</p>
                      </div>
                      <p className="text-sm text-white font-bold">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</p>
                    </div>
                  ))}
                </div>

                <div className="card p-4 mb-5 text-sm space-y-2">
                  <div className="flex gap-2 text-slate-400"><FiMapPin className="w-4 h-4 mt-0.5 shrink-0 text-brand-400" /><span>{address}</span></div>
                  <div className="flex gap-2 text-slate-400"><FiCreditCard className="w-4 h-4 shrink-0 text-brand-400" />
                    <span>{payMethod === 'UPI' ? `UPI - ${upiId}` : 'Cash on Delivery'}</span></div>
                </div>

                {error && <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-4">{error}</div>}

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="btn-secondary flex-1 py-3.5 rounded-2xl">Back</button>
                  <button onClick={handleOrder} disabled={loading}
                    className="btn-primary flex-1 py-3.5 rounded-2xl disabled:opacity-50">
                    {loading ? 'Placing Order…' : 'Place Order'}
                  </button>
                </div>
              </div>
            )}

            {error && step !== 3 && <p className="text-red-400 text-sm">{error}</p>}
          </div>

          {/* Summary */}
          <div>
            <div className="card-glass p-5 sticky top-24">
              <h3 className="text-base font-bold text-white mb-4">Summary</h3>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between"><span className="text-slate-400">Items ({cart.length})</span><span className="text-white">₹{subtotal.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Discount</span><span className="text-green-400">−₹{discount.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Delivery</span><span className={subtotal > 999 ? 'text-green-400' : 'text-white'}>{subtotal > 999 ? 'Free' : '₹99'}</span></div>
              </div>
              <div className="gradient-divider mb-4" />
              <div className="flex justify-between items-center">
                <span className="font-bold text-white">Total</span>
                <span className="text-2xl font-black text-white">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
