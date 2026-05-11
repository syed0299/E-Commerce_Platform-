import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Pagination from '../components/Pagination';
import { useCartStore } from '../store/cartStore';
import { FiSearch, FiSliders, FiShoppingCart, FiStar, FiZap } from 'react-icons/fi';

const API = 'http://localhost:5757';
const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Accessories', 'Home', 'Sports'];

export default function Shop() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCartStore();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addedId, setAddedId] = useState(null);

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'All';
  const page = parseInt(searchParams.get('page') || '1');

  useEffect(() => {
    axios.get(`${API}/api/categories`).then(r => setCategories(r.data)).catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { page, limit: 12 };
    if (search) params.search = search;
    if (category !== 'All') params.category = category;
    axios.get(`${API}/api/public/products`, { params })
      .then(r => {
        setProducts(r.data.data || []);
        setTotalPages(r.data.totalPages || 1);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [search, category, page]);

  const set = (key, val) => setSearchParams(prev => { const n = new URLSearchParams(prev); n.set(key, val); if (key !== 'page') n.set('page', '1'); return n; });

  const handleAdd = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 pt-28 pb-24">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">Shop</h1>
          <p className="text-slate-400">Discover our full collection</p>
        </div>

        {/* Filters */}
        <div className="card-glass p-4 mb-8 flex flex-col lg:flex-row gap-4 items-start lg:items-center">
          <div className="relative flex-1 min-w-0 w-full">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input
              type="text" defaultValue={search}
              onKeyDown={e => e.key === 'Enter' && set('search', e.target.value)}
              placeholder="Search products… (press Enter)"
              className="input-field pl-11"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => set('category', 'All')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                ${category === 'All' ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25' : 'bg-slate-800/60 text-slate-400 hover:text-white border border-slate-700/60'}`}>
              All
            </button>
            {categories.map(cat => (
              <button key={cat.id} onClick={() => set('category', cat.name)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                  ${category === cat.name ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25' : 'bg-slate-800/60 text-slate-400 hover:text-white border border-slate-700/60'}`}>
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="card overflow-hidden animate-pulse">
                <div className="skeleton h-52" />
                <div className="p-4 space-y-3"><div className="skeleton h-4 w-3/4 rounded" /><div className="skeleton h-4 w-1/2 rounded" /><div className="skeleton h-10 rounded-xl" /></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-10">
              {products.map(product => (
                <div key={product.id} className="card group overflow-hidden hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/10">
                  <div className="relative h-52 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden cursor-pointer"
                    onClick={() => navigate(`/product/${product.id}`)}>
                    <img
                      src={product.imageUrl?.startsWith('http') ? product.imageUrl : `https://picsum.photos/seed/${product.id}/400/300`}
                      alt={product.name}
                      onError={e => { e.target.src = `https://picsum.photos/seed/${product.id}/400/300`; }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-white text-sm leading-tight cursor-pointer hover:text-brand-400 transition-colors line-clamp-2 mb-1"
                      onClick={() => navigate(`/product/${product.id}`)}>
                      {product.name}
                    </h3>
                    <span className="text-xs text-slate-500 mb-3 block">{product.category?.name}</span>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-white">₹{product.price?.toLocaleString('en-IN')}</span>
                      <button onClick={() => handleAdd(product)} disabled={product.stock === 0}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all active:scale-95
                          ${addedId === product.id
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-brand-500/10 hover:bg-brand-500 text-brand-400 hover:text-white border border-brand-500/20 hover:border-transparent'
                          } disabled:opacity-40 disabled:cursor-not-allowed`}>
                        <FiShoppingCart className="w-3.5 h-3.5" />
                        {addedId === product.id ? 'Added!' : 'Add'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Pagination page={page} totalPages={totalPages} onPageChange={p => set('page', p)} />
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
