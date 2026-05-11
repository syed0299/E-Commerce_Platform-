import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from './store/authStore';
import ErrorBoundary from './components/ErrorBoundary';

// Public Pages
import PublicHome     from './pages/PublicHome';
import Shop           from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart           from './pages/Cart';
import Login          from './pages/Login';
import Signup         from './pages/Signup';

// User Pages
import Checkout       from './pages/Checkout';
import OrderSuccess   from './pages/OrderSuccess';
import UserDashboard  from './pages/UserDashboard';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts  from './pages/AdminProducts';
import AdminOrders    from './pages/AdminOrders';
import AdminUsers     from './pages/AdminUsers';

function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuthStore();
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'ROLE_ADMIN') return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const { token } = useAuthStore();

  useEffect(() => {
    const id = axios.interceptors.request.use(config => {
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });
    return () => axios.interceptors.request.eject(id);
  }, [token]);

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          {/* ── Public ── */}
          <Route path="/"            element={<PublicHome />} />
          <Route path="/products"    element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart"        element={<Cart />} />
          <Route path="/login"       element={<Login />} />
          <Route path="/signup"      element={<Signup />} />

          {/* ── Authenticated User ── */}
          <Route path="/checkout" element={
            <ProtectedRoute><Checkout /></ProtectedRoute>
          } />
          <Route path="/order-success" element={
            <ProtectedRoute><OrderSuccess /></ProtectedRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute><UserDashboard /></ProtectedRoute>
          } />
          <Route path="/orders" element={
            <ProtectedRoute><UserDashboard /></ProtectedRoute>
          } />

          {/* ── Admin ── */}
          <Route path="/admin" element={
            <ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/products" element={
            <ProtectedRoute adminOnly><AdminProducts /></ProtectedRoute>
          } />
          <Route path="/admin/orders" element={
            <ProtectedRoute adminOnly><AdminOrders /></ProtectedRoute>
          } />
          <Route path="/admin/users" element={
            <ProtectedRoute adminOnly><AdminUsers /></ProtectedRoute>
          } />

          {/* ── Fallback ── */}
          <Route path="/products/*" element={<Shop />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
