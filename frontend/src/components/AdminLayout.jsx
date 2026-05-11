import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import {
  FiGrid, FiPackage, FiShoppingBag, FiShoppingCart,
  FiLogOut, FiMenu, FiX, FiChevronRight, FiUsers,
} from 'react-icons/fi';
import { TbPackage } from 'react-icons/tb';

const NAV_ITEMS = [
  { label: 'Dashboard',    to: '/admin',          icon: FiGrid },
  { label: 'Products',     to: '/admin/products', icon: FiPackage },
  { label: 'Orders',       to: '/admin/orders',   icon: FiShoppingBag },
  { label: 'Users',        to: '/admin/users',    icon: FiUsers },
];

export default function AdminLayout({ children, title }) {
  const { user, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  const Sidebar = () => (
    <aside className="flex flex-col h-full bg-slate-900 border-r border-slate-800">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800">
        <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/30">
          <TbPackage className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-extrabold text-white text-sm leading-tight">NexusStore</p>
          <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Admin Panel</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ label, to, icon: Icon }) => {
          const active = location.pathname === to;
          return (
            <Link
              key={to} to={to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${active
                  ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}
            >
              <Icon className="w-4.5 h-4.5 shrink-0" />
              {label}
              {active && <FiChevronRight className="w-3.5 h-3.5 ml-auto text-brand-500/60" />}
            </Link>
          );
        })}
      </nav>

      {/* User Footer */}
      <div className="p-3 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-800/40 mb-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-semibold truncate">{user?.name}</p>
            <p className="text-slate-500 text-[10px] truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 text-sm font-medium transition-all"
        >
          <FiLogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen mesh-bg flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-60 shrink-0 flex-col fixed left-0 top-0 h-full z-30">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-64 z-50 lg:hidden animate-slide-in-left">
            <Sidebar />
          </div>
        </>
      )}

      {/* Main */}
      <div className="flex-1 lg:ml-60 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/70 flex items-center gap-4 px-4 sm:px-6">
          <button onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all lg:hidden">
            <FiMenu className="w-5 h-5" />
          </button>

          <div className="flex-1">
            <h1 className="text-lg font-bold text-white">{title}</h1>
          </div>

          <Link to="/" className="btn-ghost text-sm text-slate-400 hover:text-white">
            ← Back to Store
          </Link>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
