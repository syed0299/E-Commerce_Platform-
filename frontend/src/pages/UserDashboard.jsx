import { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { useOrderStore } from '../store/orderStore';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  FiUser, FiMail, FiMapPin, FiPackage, FiClock,
  FiLogOut, FiChevronRight, FiBox, FiTruck, FiCheck, FiEdit3,
} from 'react-icons/fi';
import { HiOutlineShoppingBag } from 'react-icons/hi2';

const API = 'http://localhost:5757';

const STATUS_STYLES = {
  PENDING:    { badge: 'badge-amber',  icon: FiClock },
  PROCESSING: { badge: 'badge-brand',  icon: FiPackage },
  SHIPPED:    { badge: 'badge-brand',  icon: FiTruck },
  DELIVERED:  { badge: 'badge-green',  icon: FiCheck },
  CANCELLED:  { badge: 'badge-red',    icon: FiBox },
};

const TABS = [
  { id: 'orders',  label: 'My Orders',  icon: HiOutlineShoppingBag },
  { id: 'cart',    label: 'My Cart',    icon: FiBox },
  { id: 'profile', label: 'Profile',    icon: FiUser },
  { id: 'address', label: 'Addresses',  icon: FiMapPin },
];

export default function UserDashboard() {
  const { user, token, logout } = useAuthStore();
  const { cart, removeFromCart, updateQuantity, clearCart, fetchCart } = useCartStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('orders');
  const { userOrders: orders, loading: loadingOrders, fetchUserOrders } = useOrderStore();
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/orders')) setActiveTab('orders');
    else if (path.includes('/profile')) setActiveTab('profile');
    else if (path.includes('/address')) setActiveTab('address');
  }, [location.pathname]);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    fetchUserOrders();
  }, [user]);


  const handleLogout = () => { logout(); navigate('/'); };

  if (!user) return null;

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16">

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-brand-500/30">
              {user.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">{user.name}</h1>
              <p className="text-slate-500 text-sm flex items-center gap-1.5 mt-0.5">
                <FiMail className="w-3.5 h-3.5" /> {user.email}
              </p>
            </div>
          </div>
          <button onClick={handleLogout} className="btn-ghost text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10">
            <FiLogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar Tabs */}
          <aside className="lg:w-56 shrink-0">
            <div className="card p-2 lg:sticky lg:top-24 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible custom-scroll">
              {TABS.map(tab => (
                <button key={tab.id} onClick={() => {
                   if (tab.id === 'cart') { navigate('/cart'); } else { setActiveTab(tab.id); }
                }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 w-full text-left
                    ${activeTab === tab.id
                      ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}>
                  <tab.icon className="w-4 h-4 shrink-0" />
                  {tab.label}
                </button>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1 min-w-0">

            {/* ── ORDERS TAB ── */}
            {activeTab === 'orders' && (
              <div className="space-y-4 animate-fade-in">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-bold text-white">Order History</h2>
                  <span className="text-slate-500 text-sm">{orders.length} order{orders.length !== 1 ? 's' : ''}</span>
                </div>

                {loadingOrders ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map(i => <div key={i} className="skeleton h-24 rounded-2xl" />)}
                  </div>
                ) : orders.length === 0 ? (
                  <div className="card p-16 text-center border-dashed">
                    <div className="w-16 h-16 bg-slate-800/60 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FiBox className="w-7 h-7 text-slate-600" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">No orders yet</h3>
                    <p className="text-slate-500 text-sm mb-6">Start shopping to see your orders here</p>
                    <Link to="/products" className="btn-primary text-sm">Browse Products</Link>
                  </div>
                ) : (
                  orders.map(order => {
                    const s = STATUS_STYLES[order.status] || STATUS_STYLES.PENDING;
                    const StatusIcon = s.icon;
                    const isExpanded = expandedOrder === order.id;
                    return (
                      <div key={order.id} className="card overflow-hidden hover:border-slate-700/80 transition-colors">
                        {/* Order row */}
                        <button
                          className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 text-left hover:bg-slate-800/20 transition-colors"
                          onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                              <StatusIcon className="w-5 h-5 text-slate-400" />
                            </div>
                            <div>
                              <div className="flex items-center gap-3 mb-1">
                                <p className="text-white font-semibold text-sm">Order #{order.id}</p>
                                <span className={`badge text-[10px] ${s.badge}`}>{order.status}</span>
                                {order.paymentMethod && (
                                  <span className="badge badge-amber text-[10px]">{order.paymentMethod}</span>
                                )}
                              </div>
                              <p className="text-slate-500 text-xs">
                                {order.createdAt
                                  ? new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
                                  : 'Date unavailable'}
                                {order.orderItems && ` · ${order.orderItems.length} item${order.orderItems.length !== 1 ? 's' : ''}`}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <p className="text-white font-bold text-lg">
                              ₹{order.totalAmount?.toLocaleString('en-IN')}
                            </p>
                            <FiChevronRight className={`w-4 h-4 text-slate-600 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
                          </div>
                        </button>

                        {/* Expanded items */}
                        {isExpanded && (
                          <div className="border-t border-slate-800 p-5 animate-slide-up">
                            <div className="space-y-2 mb-4">
                              {order.orderItems?.map(item => (
                                <div key={item.id} className="flex items-center gap-3 bg-slate-800/40 rounded-xl p-3">
                                  <img src={item.product?.imageUrl?.startsWith('http') ? item.product.imageUrl : `https://picsum.photos/seed/${item.product?.id || 1}/60/60`}
                                    onError={e => { e.target.src = `https://picsum.photos/seed/${item.product?.id || 1}/60/60`; }}
                                    className="w-10 h-10 rounded-xl object-cover border border-slate-700 shrink-0"
                                    alt={item.product?.name} />
                                  <div className="flex-1 min-w-0">
                                    <p className="text-white text-sm font-medium truncate">{item.product?.name}</p>
                                    <p className="text-slate-500 text-xs">Qty: {item.quantity}</p>
                                  </div>
                                  <p className="text-white font-semibold text-sm shrink-0">
                                    ₹{((item.price || 0) * (item.quantity || 0)).toLocaleString('en-IN')}
                                  </p>
                                </div>
                              ))}
                            </div>
                            {order.shippingAddress && (
                              <p className="text-xs text-slate-500 flex items-start gap-1.5">
                                <FiMapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-brand-400" />
                                {order.shippingAddress}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* ── PROFILE TAB ── */}
            {activeTab === 'profile' && (
              <div className="animate-fade-in">
                <h2 className="text-xl font-bold text-white mb-6">Profile Settings</h2>
                <div className="card p-6 md:p-8">
                  <div className="flex items-center gap-6 pb-6 mb-6 border-b border-slate-800">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-brand-500/30">
                      {user.name?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{user.name}</h3>
                      <p className="text-slate-500 text-sm">{user.email}</p>
                      <span className="badge-brand mt-2 text-[10px]">
                        {user.role === 'ROLE_ADMIN' ? 'Administrator' : 'Customer'}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: 'Full Name',  type: 'text',  val: user.name,  placeholder: '' },
                      { label: 'Email',      type: 'email', val: user.email, placeholder: '', disabled: true },
                      { label: 'Phone',      type: 'tel',   val: '',         placeholder: '+91 98765 43210' },
                      { label: 'Date of Birth', type: 'date', val: '',       placeholder: '' },
                    ].map(({ label, type, val, placeholder, disabled }) => (
                      <div key={label}>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">{label}</label>
                        <input type={type} defaultValue={val} placeholder={placeholder}
                          disabled={disabled}
                          className={`input-field ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`} />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end gap-3 pt-6 mt-6 border-t border-slate-800">
                    <button className="btn-secondary text-sm">Discard</button>
                    <button className="btn-primary text-sm">
                      <FiEdit3 className="w-4 h-4" /> Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── ADDRESS TAB ── */}
            {activeTab === 'address' && (
              <div className="animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">Saved Addresses</h2>
                  <button className="btn-primary text-sm"><FiMapPin className="w-4 h-4" /> Add Address</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="card p-6 border-brand-500/30 relative">
                    <span className="absolute top-4 right-4 badge-brand text-[9px]">Default</span>
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 bg-brand-500/10 rounded-xl shrink-0 mt-0.5">
                        <FiMapPin className="w-4 h-4 text-brand-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white text-sm mb-1">Home</h4>
                        <p className="text-slate-400 text-sm leading-relaxed">
                          123 Anna Salai, Flat 4B<br />Chennai, Tamil Nadu 600002
                        </p>
                        <div className="flex gap-2 mt-4">
                          <button className="btn-ghost text-xs py-1.5 px-3">Edit</button>
                          <button className="btn-ghost text-xs py-1.5 px-3 text-red-400 hover:text-red-300 hover:bg-red-500/10">Remove</button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="card p-6 border-dashed flex flex-col items-center justify-center gap-3 text-slate-500 hover:text-brand-400 hover:border-brand-500/30 transition-all group min-h-[160px]">
                    <div className="w-12 h-12 bg-slate-800/60 rounded-full flex items-center justify-center group-hover:bg-brand-500/10 transition-colors">
                      <FiMapPin className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium">Add New Address</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
