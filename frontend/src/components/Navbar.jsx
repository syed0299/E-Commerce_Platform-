import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import CartDrawer from './ui/CartDrawer';
import {
  FiSearch, FiX, FiUser, FiLogOut, FiSettings,
  FiChevronDown, FiMenu
} from 'react-icons/fi';
import { HiOutlineShoppingBag } from 'react-icons/hi2';
import { TbPackage } from 'react-icons/tb';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const { cart } = useCartStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const cartCount = (cart || []).reduce((acc, i) => acc + (i?.quantity || 0), 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchVal.trim())}`);
      setSearchOpen(false);
      setSearchVal('');
    }
  };

  const navLinks = [
    { label: 'Home',     to: '/' },
    { label: 'Shop',     to: '/products' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300
        ${scrolled ? 'bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/70 shadow-xl shadow-black/20' : 'bg-transparent'}`}>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/30">
              <TbPackage className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-extrabold text-lg text-white tracking-tight hidden sm:block">
              Nexus<span className="text-brand-400">Store</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                  ${location.pathname === link.to
                    ? 'bg-brand-500/10 text-brand-400'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5">

            {/* Search */}
            <button onClick={() => setSearchOpen(true)} className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all">
              <FiSearch className="w-5 h-5" />
            </button>

            {/* Cart - Hidden for Admins */}
            {user?.role !== 'ROLE_ADMIN' && (
              <button onClick={() => setCartOpen(true)} className="relative p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all">
                <HiOutlineShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-brand-500 text-white text-[9px] font-black rounded-full flex items-center justify-center animate-scale-in">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </button>
            )}

            {/* User Menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(o => !o)}
                  className="flex items-center gap-2 pl-1 pr-3 py-1.5 rounded-xl hover:bg-slate-800/60 transition-all group"
                >
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-slate-300 group-hover:text-white hidden sm:block max-w-[80px] truncate">
                    {user.name?.split(' ')[0]}
                  </span>
                  <FiChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform hidden sm:block ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-56 card-glass border border-slate-700/60 shadow-2xl z-20 overflow-hidden animate-scale-in">
                      <div className="p-3 border-b border-slate-700/60">
                        <p className="text-white font-semibold text-sm truncate">{user.name}</p>
                        <p className="text-slate-500 text-xs truncate">{user.email}</p>
                      </div>
                      <div className="p-1.5 space-y-0.5">
                        <Link to="/dashboard" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-xl text-sm transition-all">
                          <FiUser className="w-4 h-4" /> My Account
                        </Link>
                        <Link to="/orders" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-xl text-sm transition-all">
                          <HiOutlineShoppingBag className="w-4 h-4" /> My Orders
                        </Link>
                        {user.role === 'ROLE_ADMIN' && (
                          <Link to="/admin" onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-3 px-3 py-2.5 text-brand-400 hover:text-brand-300 hover:bg-brand-500/10 rounded-xl text-sm transition-all border border-brand-500/10 hover:border-brand-500/30 mt-1">
                            <FiSettings className="w-4 h-4" />
                            <span>Admin Panel</span>
                            <span className="ml-auto badge-brand text-[9px]">Admin</span>
                          </Link>
                        )}
                      </div>
                      <div className="p-1.5 border-t border-slate-700/60">
                        <button onClick={handleLogout} className="flex items-center gap-3 w-full px-3 py-2.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl text-sm transition-all">
                          <FiLogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-ghost py-2 px-3 text-sm hidden sm:flex">Log In</Link>
                <Link to="/signup" className="btn-primary py-2 px-4 text-sm rounded-xl">Sign Up</Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button onClick={() => setMobileOpen(o => !o)} className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all md:hidden ml-1">
              {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl px-4 py-4 space-y-1 animate-slide-up">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)}
                className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all
                  ${location.pathname === link.to ? 'bg-brand-500/10 text-brand-400' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
                {link.label}
              </Link>
            ))}
            {!user && (
              <Link to="/login" onClick={() => setMobileOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
                Log In
              </Link>
            )}
          </div>
        )}
      </nav>

      {/* Search Modal */}
      {searchOpen && (
        <>
          <div className="drawer-overlay" onClick={() => setSearchOpen(false)} />
          <div className="fixed top-0 left-0 right-0 z-50 p-4 pt-6 animate-slide-up">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="relative">
                <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  autoFocus
                  type="text"
                  value={searchVal}
                  onChange={e => setSearchVal(e.target.value)}
                  placeholder="Search for products, categories…"
                  className="w-full bg-slate-900 border border-slate-700 px-6 pl-14 pr-14 py-5 rounded-2xl text-white placeholder-slate-500 text-lg shadow-2xl focus:outline-none focus:border-brand-500/60"
                />
                <button type="button" onClick={() => setSearchOpen(false)} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                  <FiX className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
