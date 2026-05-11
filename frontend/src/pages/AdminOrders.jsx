import { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';
import { FiShoppingBag, FiSearch, FiEye } from 'react-icons/fi';
import { useOrderStore } from '../store/orderStore';

const API = 'http://localhost:5757';

const STATUS_COLORS = {
  PENDING: 'badge-amber',
  PROCESSING: 'badge-brand',
  SHIPPED: 'badge-brand',
  DELIVERED: 'badge-green',
  CANCELLED: 'badge-red',
};

export default function AdminOrders() {
  const { adminOrders: orders, loading, fetchAdminOrders } = useOrderStore();
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchAdminOrders();
  }, []);

  const filtered = orders.filter(o =>
    (o.user?.name || '').toLowerCase().includes(search.toLowerCase()) ||
    String(o.id || '').includes(search)
  );

  return (
    <AdminLayout title="Order Management">
      <div className="flex items-center justify-between mb-6">
        <div className="relative w-72">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or order ID…" className="input-field pl-10 py-2.5" />
        </div>
        <span className="text-sm text-slate-400">{filtered.length} orders</span>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(6)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <FiShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p className="font-semibold">No orders found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-900/60 border-b border-slate-800">
                <tr className="text-slate-500 text-xs">
                  {['#ID', 'Customer', 'Items', 'Total', 'Payment', 'Status', ''].map(h => (
                    <th key={h} className="text-left py-4 px-4 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filtered.map(order => (
                  <tr key={order.id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="py-3.5 px-4 text-slate-400 font-mono text-xs">#{order.id}</td>
                    <td className="py-3.5 px-4">
                      <p className="text-white font-medium">{order.user?.name}</p>
                      <p className="text-slate-500 text-xs">{order.user?.email}</p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">{order.orderItems?.length || 0} items</td>
                    <td className="py-3.5 px-4 text-white font-bold">₹{order.totalAmount?.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 px-4">
                      <span className={`badge text-xs ${order.paymentMethod === 'UPI' ? 'badge-brand' : 'badge-amber'}`}>
                        {order.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`badge text-xs ${STATUS_COLORS[order.status] || 'badge-amber'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <button onClick={() => setSelectedOrder(order === selectedOrder ? null : order)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity btn-secondary text-xs px-3 py-1.5">
                        <FiEye className="w-3.5 h-3.5" /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order detail panel */}
      {selectedOrder && (
        <div className="mt-6 card p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">Order #{selectedOrder.id} Details</h3>
            <button onClick={() => setSelectedOrder(null)} className="text-slate-500 hover:text-white transition-colors text-sm">Close</button>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-slate-500 mb-3 font-semibold uppercase tracking-wider">Customer Info</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slate-400">Name</span><span className="text-white">{selectedOrder.user?.name}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Email</span><span className="text-white">{selectedOrder.user?.email}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Payment</span><span className="text-white">{selectedOrder.paymentMethod}</span></div>
                {selectedOrder.upiId && <div className="flex justify-between"><span className="text-slate-400">UPI ID</span><span className="text-white">{selectedOrder.upiId}</span></div>}
                <div className="flex justify-between items-start"><span className="text-slate-400">Address</span><span className="text-white text-right max-w-[60%]">{selectedOrder.shippingAddress}</span></div>
              </div>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-3 font-semibold uppercase tracking-wider">Items</p>
              <div className="space-y-2">
                {selectedOrder.orderItems?.map(item => (
                  <div key={item.id} className="flex items-center gap-3 bg-slate-800/50 rounded-xl p-3">
                    <img src={item.product?.imageUrl?.startsWith('http') ? item.product.imageUrl : `https://picsum.photos/seed/${item.product?.id || 1}/60/60`}
                      onError={e => { e.target.src = `https://picsum.photos/seed/${item.product?.id || 1}/60/60`; }}
                      alt={item.product?.name}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-700 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{item.product?.name}</p>
                      <p className="text-slate-500 text-xs text-left">Qty: {item.quantity} × ₹{item.price?.toLocaleString('en-IN')}</p>
                    </div>
                    <span className="text-white font-semibold text-sm shrink-0">₹{((item.price || 0) * (item.quantity || 0)).toLocaleString('en-IN')}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm font-bold pt-2 border-t border-slate-800">
                  <span className="text-white">Total</span>
                  <span className="text-brand-400">₹{selectedOrder.totalAmount?.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
