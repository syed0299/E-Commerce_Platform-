import { FiX, FiMinus, FiPlus, FiTrash2, FiArrowRight } from 'react-icons/fi';
import { HiOutlineShoppingBag } from 'react-icons/hi2';
import { useCartStore } from '../../store/cartStore';
import { Link } from 'react-router-dom';

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, updateQuantity, removeFromCart } = useCartStore();

  const total = (cart || []).reduce((acc, item) => acc + ((item?.product?.price || 0) * (item?.quantity || 0)), 0);
  const itemCount = (cart || []).reduce((acc, item) => acc + (item?.quantity || 0), 0);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="drawer-overlay" onClick={onClose} />

      {/* Drawer Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 z-50 animate-slide-in-right flex flex-col shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-500/10 rounded-xl">
              <HiOutlineShoppingBag className="w-5 h-5 text-brand-400" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">Your Cart</h2>
              <p className="text-slate-500 text-xs">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        {!cart || cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
            <div className="w-20 h-20 bg-slate-800/60 rounded-full flex items-center justify-center">
              <HiOutlineShoppingBag className="w-9 h-9 text-slate-600" />
            </div>
            <div className="text-center">
              <p className="text-white font-semibold mb-1">Your cart is empty</p>
              <p className="text-slate-500 text-sm">Add some products to get started</p>
            </div>
            <Link to="/products" onClick={onClose} className="btn-primary mt-2">
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto custom-scroll py-4 px-6 space-y-4">
              {cart.map((item, idx) => {
                if (!item?.product) return null;
                return (
                <div key={item.product?.id || `drawer-${idx}`} className="flex gap-4 p-4 bg-slate-800/40 rounded-2xl border border-slate-700/40 hover:border-slate-700 transition-colors">
                  {/* Thumbnail */}
                  <div className="w-16 h-16 shrink-0 bg-slate-700/50 rounded-xl overflow-hidden">
                    <img 
                      src={item.product?.imageUrl?.startsWith('http') ? item.product.imageUrl : `https://picsum.photos/seed/${item.product?.id || 1}/120/120`}
                      alt={item.product?.name || 'Product'} 
                      className="w-full h-full object-cover" 
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://picsum.photos/seed/${item.product?.id || 1}/120/120`;
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm line-clamp-1">{item.product?.name || 'Unknown'}</p>
                    <p className="text-slate-500 text-xs mb-2">{item.product?.category?.name || 'Uncategorized'}</p>
                    <p className="text-brand-400 font-bold text-sm">₹{item.product?.price?.toLocaleString('en-IN') || 0}</p>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-col items-end justify-between">
                    <button onClick={() => removeFromCart(item.product?.id)} className="text-slate-600 hover:text-red-400 transition-colors p-1">
                      <FiTrash2 className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center gap-1.5 bg-slate-900 rounded-xl p-1 border border-slate-700">
                      <button onClick={() => updateQuantity(item.product?.id, (item.quantity || 1) - 1)} disabled={(item.quantity || 1) <= 1} className="p-1 text-slate-400 hover:text-white disabled:opacity-30 transition-colors">
                        <FiMinus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-white text-xs font-bold">{item.quantity || 1}</span>
                      <button onClick={() => updateQuantity(item.product?.id, (item.quantity || 1) + 1)} className="p-1 text-slate-400 hover:text-white transition-colors">
                        <FiPlus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              )})}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-800 p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">Subtotal ({itemCount} items)</span>
                <span className="text-white font-bold text-lg">₹{total.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Shipping</span>
                <span className="text-green-400 font-medium">Free</span>
              </div>
              <div className="gradient-divider" />
              <div className="flex gap-3">
                <Link to="/cart" onClick={onClose} className="btn-secondary w-1/2 text-sm py-3 rounded-xl">
                  View Cart
                </Link>
                <Link to="/checkout" onClick={onClose} className="btn-primary w-1/2 text-sm py-3 rounded-xl">
                  Checkout <FiArrowRight className="w-4 h-4 ml-1 inline-block" />
                </Link>
              </div>
              <button onClick={onClose} className="btn-ghost w-full text-sm">
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
