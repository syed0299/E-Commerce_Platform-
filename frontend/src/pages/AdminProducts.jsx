import { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiSearch, FiPackage } from 'react-icons/fi';

const API = 'http://localhost:5757';
const EMPTY = { name: '', description: '', price: '', stock: '', imageUrl: '' };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...EMPTY, categoryId: '' });
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

  const fetch = () => {
    setLoading(true);
    axios.get(`${API}/api/admin/products`, { params: { limit: 100, search } })
      .then(r => setProducts(r.data.data || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetch();
    axios.get(`${API}/api/categories`).then(r => setCategories(r.data)).catch(console.error);
  }, [search]);

  const openAdd = () => { setForm({ ...EMPTY, categoryId: '' }); setEditing(null); setShowForm(true); };
  const openEdit = (p) => { setForm({ ...p, price: p.price, stock: p.stock, categoryId: p.category?.id || '' }); setEditing(p.id); setShowForm(true); };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { 
        name: form.name,
        description: form.description,
        price: Number(form.price), 
        stock: Number(form.stock),
        imageUrl: form.imageUrl,
        category: form.categoryId ? { id: form.categoryId } : null
      };
      
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (editing) {
        await axios.put(`${API}/api/admin/products/${editing}`, payload, config);
      } else {
        await axios.post(`${API}/api/admin/products`, payload, config);
      }
      setShowForm(false);
      fetch();
    } catch (e) {
      console.error('Error saving product:', e);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete this product?')) return;
    await axios.delete(`${API}/api/admin/products/${id}`);
    fetch();
  };

  return (
    <AdminLayout title="Product Management">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-72">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search products…" className="input-field pl-10 py-2.5" />
        </div>
        <button onClick={openAdd} className="btn-primary shrink-0">
          <FiPlus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(6)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <FiPackage className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p className="font-semibold">No products found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-900/60 border-b border-slate-800">
                <tr className="text-slate-500 text-xs">
                  {['Product', 'Category', 'Price', 'Stock', 'Actions'].map(h => (
                    <th key={h} className="text-left py-4 px-4 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img src={p.imageUrl?.startsWith('http') ? p.imageUrl : `https://picsum.photos/seed/${p.id}/60/60`} alt={p.name}
                          onError={e => { e.target.src = `https://picsum.photos/seed/${p.id}/60/60`; }}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-700" />
                        <div>
                          <p className="text-white font-medium">{p.name}</p>
                          <p className="text-slate-500 text-xs line-clamp-1">{p.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">{p.category?.name || '—'}</td>
                    <td className="py-3.5 px-4 text-white font-bold">₹{p.price?.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 px-4">
                      <span className={`badge text-xs ${p.stock > 10 ? 'badge-green' : p.stock > 0 ? 'badge-amber' : 'badge-red'}`}>
                        {p.stock} units
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEdit(p)} className="btn-secondary text-xs px-3 py-1.5">
                          <FiEdit2 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button onClick={() => remove(p.id)} className="btn-danger text-xs px-3 py-1.5">
                          <FiTrash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Slide-over Form */}
      {showForm && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={() => setShowForm(false)} />
          <div className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 z-50 overflow-y-auto shadow-2xl animate-slide-in-right">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">{editing ? 'Edit Product' : 'Add Product'}</h2>
                <button onClick={() => setShowForm(false)} className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
                  <FiX className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={save} className="space-y-4">
                {[
                  { label: 'Product Name', key: 'name', type: 'text', placeholder: 'e.g. iPhone 15 Pro' },
                  { label: 'Description', key: 'description', type: 'text', placeholder: 'Brief product description' },
                  { label: 'Price (₹)', key: 'price', type: 'number', placeholder: '0.00' },
                  { label: 'Stock Quantity', key: 'stock', type: 'number', placeholder: '0' },
                  { label: 'Image URL', key: 'imageUrl', type: 'text', placeholder: 'https://…' },
                ].map(({ label, key, type, placeholder }) => (
                  <div key={key}>
                    <label className="text-sm font-medium text-slate-300 mb-1.5 block">{label}</label>
                    <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                      placeholder={placeholder} required={key !== 'imageUrl'} className="input-field" />
                  </div>
                ))}
                
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-1.5 block">Category</label>
                  <select 
                    value={form.categoryId} 
                    onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))}
                    className="input-field w-full"
                    required
                  >
                    <option value="">Select a category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1 py-3 rounded-2xl">Cancel</button>
                  <button type="submit" disabled={saving} className="btn-primary flex-1 py-3 rounded-2xl disabled:opacity-50">
                    {saving ? 'Saving…' : editing ? 'Update Product' : 'Create Product'}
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

