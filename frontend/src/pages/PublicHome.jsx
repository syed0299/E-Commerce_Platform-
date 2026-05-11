import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCartStore } from '../store/cartStore';
import { FiSearch, FiSliders, FiChevronRight, FiShoppingCart, FiStar, FiArrowRight, FiZap } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi2';

const API = 'http://localhost:5757';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Accessories', 'Home', 'Sports'];

export default function PublicHome() {
  const navigate = useNavigate();
  const { addToCart } = useCartStore();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceMax, setPriceMax] = useState(100000);
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (selectedCategory !== 'All') params.category = selectedCategory;
    axios.get(`${API}/api/public/products`, { params })
      .then(r => setProducts(r.data.data || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [search, selectedCategory]);

  const filtered = products.filter(p => p.price <= priceMax);

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-600/8 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium mb-6 animate-fade-in">
            <HiOutlineSparkles className="w-4 h-4" />
            Premium Shopping Experience
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-6 animate-slide-up">
            Discover Your
            <span className="block bg-gradient-to-r from-brand-400 via-purple-400 to-brand-400 bg-clip-text text-transparent">
              Perfect Style
            </span>
          </h1>
          <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 animate-slide-up">
            Curated collections crafted for those who demand excellence. Shop the latest trends with unmatched quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center animate-slide-up">
            <Link to="/products" className="btn-primary px-8 py-4 text-base rounded-2xl">
              Explore Shop <FiArrowRight className="w-4 h-4" />
            </Link>
            <button onClick={() => document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline px-8 py-4 text-base rounded-2xl">
              Browse Now
            </button>
          </div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section id="products-section" className="max-w-7xl mx-auto px-4 pb-24">

        {/* Filters Bar */}
        <div className="card-glass p-4 mb-8 flex flex-col lg:flex-row gap-4 items-start lg:items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-0 w-full">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products…"
              className="input-field pl-11 py-3"
            />
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 shrink-0">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                  ${selectedCategory === cat
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                    : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-700/60 border border-slate-700/60'}`}
              >{cat}</button>
            ))}
          </div>

          {/* Price filter */}
          <div className="flex items-center gap-3 shrink-0">
            <FiSliders className="text-slate-500 w-4 h-4" />
            <input
              type="range" min={0} max={100000} step={500}
              value={priceMax}
              onChange={e => setPriceMax(+e.target.value)}
              className="w-32 accent-brand-500"
            />
            <span className="text-sm text-slate-400 whitespace-nowrap">
              ₹{priceMax.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-slate-400 text-sm">
            {loading ? 'Loading…' : `${filtered.length} products found`}
          </p>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card overflow-hidden animate-pulse">
                <div className="skeleton h-52 w-full" />
                <div className="p-4 space-y-3">
                  <div className="skeleton h-4 w-3/4 rounded" />
                  <div className="skeleton h-4 w-1/2 rounded" />
                  <div className="skeleton h-10 w-full rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map(product => (
              <div key={product.id} className="card group overflow-hidden hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/10">
                <div
                  className="relative h-52 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden cursor-pointer"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl.startsWith('http') ? product.imageUrl : `https://picsum.photos/seed/${product.id}/400/300`}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={e => { e.target.src = `https://picsum.photos/seed/${product.id}/400/300`; }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-16 h-16 rounded-2xl bg-brand-500/10 flex items-center justify-center">
                        <FiZap className="w-8 h-8 text-brand-400" />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {product.stock < 10 && product.stock > 0 && (
                    <span className="absolute top-2 left-2 badge-amber text-xs">Low Stock</span>
                  )}
                  {product.stock === 0 && (
                    <span className="absolute top-2 left-2 badge-red text-xs">Sold Out</span>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3
                      className="font-semibold text-white text-sm leading-tight cursor-pointer hover:text-brand-400 transition-colors line-clamp-2"
                      onClick={() => navigate(`/product/${product.id}`)}
                    >{product.name}</h3>
                  </div>
                  {product.category?.name && (
                    <span className="text-xs text-slate-500 mb-2 block">{product.category.name}</span>
                  )}
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className={`w-3 h-3 ${i < 4 ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                    ))}
                    <span className="text-xs text-slate-500 ml-1">(24)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-white">
                      ₹{product.price?.toLocaleString('en-IN')}
                    </span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 active:scale-95
                        ${addedId === product.id
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-brand-500/10 hover:bg-brand-500 text-brand-400 hover:text-white border border-brand-500/20 hover:border-transparent hover:shadow-lg hover:shadow-brand-500/25'
                        } disabled:opacity-40 disabled:cursor-not-allowed`}
                    >
                      <FiShoppingCart className="w-3.5 h-3.5" />
                      {addedId === product.id ? 'Added!' : 'Add'}
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-24 text-slate-500">
                <FiSearch className="w-12 h-12 mb-4 opacity-40" />
                <h3 className="text-lg font-semibold text-slate-400 mb-1">No products found</h3>
                <p className="text-sm">Try adjusting your filters</p>
              </div>
            )}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
