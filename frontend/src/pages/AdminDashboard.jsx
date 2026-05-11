import { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';
import { FiUsers, FiShoppingBag, FiPackage, FiTrendingUp, FiDollarSign, FiActivity } from 'react-icons/fi';
import { HiOutlineShoppingCart } from 'react-icons/hi2';
import { useStatsStore } from '../store/statsStore';

const API = 'http://localhost:5757';

export default function AdminDashboard() {
  const { stats, loading, fetchStats } = useStatsStore();

  useEffect(() => {
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Orders', value: stats.totalOrders || 0, icon: FiShoppingBag, color: 'brand', change: '+12%' },
    { label: 'Total Products', value: stats.totalProducts || 0, icon: FiPackage, color: 'purple', change: '+4%' },
    { label: 'Revenue', value: `₹${(stats.totalRevenue || 0).toLocaleString('en-IN')}`, icon: FiDollarSign, color: 'green', change: '+18%' },
    { label: 'Total Users', value: stats.totalUsers || 0, icon: FiUsers, color: 'amber', change: '+7%' },
  ];

  const colorMap = {
    brand: 'from-brand-500/20 to-brand-600/5 border-brand-500/20 text-brand-400',
    purple: 'from-purple-500/20 to-purple-600/5 border-purple-500/20 text-purple-400',
    green: 'from-green-500/20 to-green-600/5 border-green-500/20 text-green-400',
    amber: 'from-amber-500/20 to-amber-600/5 border-amber-500/20 text-amber-400',
  };

  const recentOrders = (stats.orders || []).slice(0, 5);

  return (
    <AdminLayout title="Dashboard">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {statCards.map(({ label, value, icon: Icon, color, change }) => (
          <div key={label} className={`card bg-gradient-to-br ${colorMap[color]} p-5`}>
            <div className="flex items-start justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br border ${colorMap[color].split(' ').slice(0, 2).join(' ')} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${colorMap[color].split(' ').pop()}`} />
              </div>
              <span className="text-xs font-semibold text-green-400 bg-green-500/10 px-2 py-1 rounded-full">{change}</span>
            </div>
            <p className="text-slate-400 text-sm mb-1">{label}</p>
            <p className="text-2xl font-black text-white">{loading ? '—' : value}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white">Recent Orders</h2>
          <span className="badge-brand text-xs">{recentOrders.length} latest</span>
        </div>
        {loading ? (
          <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
        ) : recentOrders.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <HiOutlineShoppingCart className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No orders yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-500 text-xs border-b border-slate-800">
                  {['Order ID', 'Customer', 'Amount', 'Payment', 'Status'].map(h => (
                    <th key={h} className="text-left py-3 px-2 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {recentOrders.map(order => (
                  <tr key={order.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-3.5 px-2 text-slate-400 font-mono">#{order.id}</td>
                    <td className="py-3.5 px-2 text-white font-medium">{order.user?.name || '—'}</td>
                    <td className="py-3.5 px-2 text-white font-bold">₹{order.totalAmount?.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 px-2">
                      <span className={`badge text-xs ${order.paymentMethod === 'UPI' ? 'badge-brand' : 'badge-amber'}`}>
                        {order.paymentMethod || '—'}
                      </span>
                    </td>
                    <td className="py-3.5 px-2">
                      <span className={`badge text-xs ${
                        order.status === 'DELIVERED' ? 'badge-green' :
                        order.status === 'PROCESSING' ? 'badge-brand' :
                        order.status === 'CANCELLED' ? 'badge-red' : 'badge-amber'
                      }`}>{order.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
