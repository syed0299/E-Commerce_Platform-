import { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';
import { FiUsers, FiPlus, FiTrash2, FiSearch, FiX, FiUser } from 'react-icons/fi';

const API = 'http://localhost:5757';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'USER' });

  const fetchUsers = () => {
    setLoading(true);
    axios.get(`${API}/api/admin/users`)
      .then(r => setUsers(r.data || []))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, []);

  const filtered = users.filter(u =>
    (u.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (u.email || '').toLowerCase().includes(search.toLowerCase())
  );

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.post(`${API}/api/admin/users`, form);
      setShowForm(false);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create user');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!confirm('Are you sure you want to delete this user? This cannot be undone.')) return;
    try {
      await axios.delete(`${API}/api/admin/users/${id}`);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete user');
    }
  };

  return (
    <AdminLayout title="User Management">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-72">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search users…" className="input-field pl-10 py-2.5" />
        </div>
        <button onClick={() => { setForm({ name: '', email: '', password: '', role: 'USER' }); setShowForm(true); }} className="btn-primary shrink-0">
          <FiPlus className="w-4 h-4" /> Add User
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <FiUsers className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p className="font-semibold">No users found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-900/60 border-b border-slate-800">
                <tr className="text-slate-500 text-xs text-left">
                  <th className="py-4 px-4 font-semibold">User</th>
                  <th className="py-4 px-4 font-semibold">Email</th>
                  <th className="py-4 px-4 font-semibold">Role</th>
                  <th className="py-4 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filtered.map(u => (
                  <tr key={u.id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="py-3.5 px-4 text-white font-medium flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                        <FiUser className="w-4 h-4 text-slate-400" />
                      </div>
                      {u.name}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">{u.email}</td>
                    <td className="py-3.5 px-4">
                      <span className={`badge text-[10px] ${u.role === 'ROLE_ADMIN' ? 'badge-brand' : 'badge-green'}`}>
                        {u.role === 'ROLE_ADMIN' ? 'Admin' : 'Customer'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button onClick={() => remove(u.id)} className="opacity-0 group-hover:opacity-100 transition-opacity btn-danger text-xs px-3 py-1.5 ml-auto">
                        <FiTrash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add User Modal */}
      {showForm && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={() => setShowForm(false)} />
          <div className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 z-50 overflow-y-auto shadow-2xl animate-slide-in-right">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Add New User</h2>
                <button onClick={() => setShowForm(false)} className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
                  <FiX className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={save} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-1.5 block">Full Name</label>
                  <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="input-field" placeholder="John Doe" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-1.5 block">Email Address</label>
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required className="input-field" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-1.5 block">Password</label>
                  <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required className="input-field" placeholder="••••••••" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-1.5 block">Role</label>
                  <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="input-field bg-slate-800">
                    <option value="USER">Customer</option>
                    <option value="ADMIN">Administrator</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1 py-3 rounded-2xl">Cancel</button>
                  <button type="submit" disabled={saving} className="btn-primary flex-1 py-3 rounded-2xl disabled:opacity-50">
                    {saving ? 'Creating…' : 'Create User'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}
