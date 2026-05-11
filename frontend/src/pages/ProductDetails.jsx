import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCartStore } from '../store/cartStore';
import { FiShoppingCart, FiStar, FiPackage, FiArrowLeft, FiCheck, FiZap } from 'react-icons/fi';
import { HiOutlineShieldCheck, HiOutlineTruck } from 'react-icons/hi2';

const API = 'http://localhost:5757';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCartStore();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    axios.get(`${API}/api/public/products/${id}`)
      .then(r => setProduct(r.data))
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-28 pb-24">
        <div className="grid md:grid-cols-2 gap-12 animate-pulse">
          <div className="skeleton h-96 rounded-3xl" />
          <div className="space-y-4 pt-4">
            <div className="skeleton h-6 w-1/3 rounded" />
            <div className="skeleton h-10 w-full rounded" />
            <div className="skeleton h-4 w-2/3 rounded" />
            <div className="skeleton h-24 rounded-xl" />
            <div className="skeleton h-14 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );

  if (!product) return null;

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-28 pb-24">

        {/* Breadcrumb */}
        <button onClick={() => navigate('/products', { replace: true })} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8 group">
          <FiArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Products
        </button>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl overflow-hidden border border-slate-700/60 shadow-2xl">
              <img
                src={product.imageUrl?.startsWith('http') ? product.imageUrl : `https://picsum.photos/seed/${product.id}/600/600`}
                onError={e => { e.target.src = `https://picsum.photos/seed/${product.id}/600/600`; }}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl -z-10" />
          </div>

          {/* Details */}
          <div className="animate-slide-up">
            {product.category?.name && (
              <span className="badge-brand text-xs mb-3 inline-block">{product.category.name}</span>
            )}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className={`w-4 h-4 ${i < 4 ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                ))}
              </div>
              <span className="text-slate-400 text-sm">4.0 (124 reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-black text-white">₹{product.price?.toLocaleString('en-IN')}</span>
              <span className="text-slate-500 line-through text-lg">₹{(product.price * 1.2)?.toLocaleString('en-IN')}</span>
              <span className="badge-green text-xs">20% OFF</span>
            </div>

            {/* Description */}
            <p className="text-slate-400 leading-relaxed mb-6">
              {product.description || 'Experience premium quality with this exceptional product, designed for those who appreciate craftsmanship and performance.'}
            </p>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2 h-2 rounded-full ${product.stock > 5 ? 'bg-green-400' : product.stock > 0 ? 'bg-amber-400' : 'bg-red-400'}`} />
              <span className={`text-sm font-medium ${product.stock > 5 ? 'text-green-400' : product.stock > 0 ? 'text-amber-400' : 'text-red-400'}`}>
                {product.stock > 5 ? 'In Stock' : product.stock > 0 ? `Low Stock (${product.stock} left)` : 'Out of Stock'}
              </span>
            </div>

            {/* Qty */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-slate-400 text-sm font-medium">Quantity</span>
              <div className="flex items-center gap-0 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors font-bold text-lg">−</button>
                <span className="w-12 text-center text-white font-semibold">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors font-bold text-lg">+</button>
              </div>
            </div>

            {/* CTA */}
            <button onClick={handleAdd} disabled={product.stock === 0}
              className={`w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-3 transition-all duration-300 active:scale-[0.98]
                ${added
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'btn-primary text-lg'
                } disabled:opacity-40 disabled:cursor-not-allowed`}>
              {added ? <><FiCheck className="w-5 h-5" />Added to Cart!</> : <><FiShoppingCart className="w-5 h-5" />Add to Cart</>}
            </button>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { icon: HiOutlineTruck, label: 'Free Delivery', sub: 'On orders > ₹999' },
                { icon: HiOutlineShieldCheck, label: 'Secure Payment', sub: 'UPI & COD' },
                { icon: FiPackage, label: 'Easy Returns', sub: '7-day policy' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="card p-3 text-center">
                  <Icon className="w-5 h-5 text-brand-400 mx-auto mb-1" />
                  <p className="text-white text-xs font-semibold">{label}</p>
                  <p className="text-slate-500 text-xs">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
