import { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';
import { FiShoppingCart, FiMinus, FiPlus, FiTrash2, FiSearch, FiUser } from 'react-icons/fi';
import { HiOutlineShoppingCart } from 'react-icons/hi2';

const API = 'http://localhost:5757';

export default function AdminCarts() {
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const fetchCarts = () => {
    axios.get(`${API}/api/admin/carts`)
      .then(r => setCarts(r.data || []))
      .catch(() => setCarts([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCarts(); }, []);

  const addItem = (userId, productId, qty) => {
    axios.post(`${API}/api/admin/carts/user/${userId}/add`, { productId, quantity: qty })
      .then(fetchCarts);
  };

  const filtered = carts.filter(c =>
    c.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.user?.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout title="Cart Control Panel">
      <div className="flex items-center justify-between mb-6">
        <div className="relative w-72">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by user…" className="input-field pl-10 py-2.5" />
        </div>
        <span className="text-sm text-slate-400">{filtered.length} active carts</span>
      </div>

      {loading ? (
        <div className="space-y-4">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-20 rounded-2xl" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24 text-slate-500 card">
          <HiOutlineShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-40" />
          <p className="font-semibold">No carts found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(cart => {
            const isOpen = expandedId === cart.id;
            const cartTotal = cart.items?.reduce((a, i) => a + i.product?.price * i.quantity, 0) || 0;

            return (
              <div key={cart.id} className="card overflow-hidden">
                {/* Cart Header */}
                <button
                  onClick={() => setExpandedId(isOpen ? null : cart.id)}
                  className="w-full flex items-center gap-4 p-4 hover:bg-slate-800/30 transition-colors text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                    <FiUser className="w-5 h-5 text-brand-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm">{cart.user?.name}</p>
                    <p className="text-slate-500 text-xs">{cart.user?.email}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-white font-bold">₹{cartTotal.toLocaleString('en-IN')}</p>
                    <p className="text-slate-500 text-xs">{cart.items?.length || 0} items</p>
                  </div>
                  <span className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>▾</span>
                </button>

                {/* Expanded Cart Items */}
                {isOpen && (
                  <div className="border-t border-slate-800 p-4 animate-slide-up">
                    {cart.items?.length === 0 ? (
                      <p className="text-slate-500 text-sm text-center py-4">Cart is empty</p>
                    ) : (
                      <div className="space-y-3">
                        {cart.items.map(item => (
                          <div key={item.id} className="flex items-center gap-3 bg-slate-800/40 rounded-xl p-3">
                            <img src={item.product?.imageUrl?.startsWith('http') ? item.product.imageUrl : `https://picsum.photos/seed/${item.product?.id || 1}/60/60`}
                              onError={e => { e.target.src = `https://picsum.photos/seed/${item.product?.id || 1}/60/60`; }}
                              alt={item.product?.name}
                              className="w-12 h-12 rounded-xl object-cover border border-slate-700 shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="text-white text-sm font-medium truncate">{item.product?.name}</p>
                              <p className="text-slate-500 text-xs">₹{item.product?.price?.toLocaleString('en-IN')} each</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <div className="flex items-center bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
                                <button onClick={() => addItem(cart.user?.id, item.product?.id, -1)}
                                  className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                                  <FiMinus className="w-3 h-3" />
                                </button>
                                <span className="w-8 text-center text-white text-xs font-semibold">{item.quantity}</span>
                                <button onClick={() => addItem(cart.user?.id, item.product?.id, 1)}
                                  className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                                  <FiPlus className="w-3 h-3" />
                                </button>
                              </div>
                              <span className="text-white font-bold text-sm w-20 text-right">
                                ₹{((item.product?.price || 0) * item.quantity).toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </AdminLayout>
  );
}
