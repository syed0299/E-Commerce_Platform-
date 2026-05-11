import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { FiMail, FiLock, FiArrowRight, FiUser, FiShield } from 'react-icons/fi';
import { TbPackage } from 'react-icons/tb';

const API = 'http://localhost:5757';

export default function Login() {
  const [portal, setPortal]     = useState('user'); // 'user' | 'admin'
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState(null);
  const [loading, setLoading]   = useState(false);
  const { login }               = useAuthStore();
  const { fetchCart }           = useCartStore();
  const navigate                = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const endpoint = portal === 'admin'
      ? `${API}/api/auth/login/admin`
      : `${API}/api/auth/login/user`;
    try {
      const res = await axios.post(endpoint, { email, password });
      login(res.data, res.data.token);
      if (portal === 'user') {
        await fetchCart(res.data.token);
      }
      navigate(portal === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const autofill = (type) => {
    if (type === 'admin') { setEmail('admin@nexus.com'); setPassword('admin123'); setPortal('admin'); }
    else                  { setEmail('user@nexus.com');  setPassword('user123');  setPortal('user'); }
  };

  return (
    <div className="min-h-screen mesh-bg flex items-center justify-center p-4">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10 animate-slide-up">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-10">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/30">
            <TbPackage className="w-5 h-5 text-white" />
          </div>
          <span className="font-extrabold text-xl text-white">Nexus<span className="text-brand-400">Store</span></span>
        </Link>

        <div className="card-glass p-8 sm:p-10 border border-slate-700/40 shadow-2xl">

          {/* Portal Toggle */}
          <div className="flex bg-slate-800/60 rounded-2xl p-1 mb-8 border border-slate-700/40">
            {[
              { id: 'user',  label: 'User Login',  icon: FiUser },
              { id: 'admin', label: 'Admin Login',  icon: FiShield },
            ].map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => { setPortal(id); setError(null); }}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                  ${portal === id
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                    : 'text-slate-400 hover:text-white'}`}>
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">Welcome back</h1>
            <p className="text-slate-500 text-sm">
              Sign in as {portal === 'admin' ? 'Administrator' : 'Customer'}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center animate-scale-in">
                {typeof error === 'string' ? error : 'Login failed. Please try again.'}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                <input required type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com" className="input-field pl-11" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                <input required type="password" value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••" className="input-field pl-11" />
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3.5 text-sm rounded-2xl glow-brand disabled:opacity-60">
              {loading
                ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Signing in…</>
                : <>Sign In <FiArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <div className="gradient-divider my-6" />

          {/* Demo Accounts */}
          <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/40 mb-6">
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold mb-2">Quick Demo</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button onClick={() => autofill('admin')}
                className="p-2.5 bg-slate-800/50 hover:bg-brand-500/10 hover:border-brand-500/30 border border-transparent rounded-xl text-slate-300 transition-all text-left">
                <span className="block font-bold text-brand-400 mb-0.5">Admin</span>
                admin@nexus.com
              </button>
              <button onClick={() => autofill('user')}
                className="p-2.5 bg-slate-800/50 hover:bg-brand-500/10 hover:border-brand-500/30 border border-transparent rounded-xl text-slate-300 transition-all text-left">
                <span className="block font-bold text-brand-400 mb-0.5">User</span>
                user@nexus.com
              </button>
            </div>
          </div>

          <p className="text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/signup" className="text-brand-400 font-semibold hover:text-brand-300 transition-colors">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
