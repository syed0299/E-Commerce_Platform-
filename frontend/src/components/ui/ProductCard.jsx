import { FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { useState } from 'react';
import { HiOutlineShoppingBag } from 'react-icons/hi2';
import { FiHeart, FiCheck } from 'react-icons/fi';

export default function ProductCard({ product }) {
  const { addToCart } = useCartStore();
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked(l => !l);
  };

  const inStock = product.stock > 0;

  return (
    <Link to={`/product/${product.id}`} className="group relative flex flex-col card overflow-hidden
      hover:border-brand-500/30 hover:-translate-y-1 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-500/10">

      {/* Image Container */}
      <div className="relative aspect-square bg-slate-800/50 overflow-hidden">
        <img
          src={product.imageUrl || "/images/default.png"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/images/default.png";
          }}
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Stock badge */}
        {!inStock && (
          <div className="absolute top-3 left-3">
            <span className="badge-red text-[10px]">Out of Stock</span>
          </div>
        )}

        {/* Wishlist */}
        <button
          onClick={handleLike}
          className={`absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md border transition-all duration-200
            ${liked ? 'bg-red-500 border-red-400 text-white' : 'bg-slate-900/70 border-slate-700/50 text-slate-400 hover:text-red-400 hover:border-red-400/50'}
            opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0`}
        >
          <FiHeart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
        </button>

        {/* Rating */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-full
          opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
          <FiStar className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span className="text-xs font-semibold text-white">4.8</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-[11px] font-semibold text-brand-400 uppercase tracking-widest mb-2">{product.category?.name}</p>
        <h3 className="font-semibold text-slate-100 text-sm leading-snug mb-3 line-clamp-2 group-hover:text-white transition-colors">
          {product.name}
        </h3>

        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-xl font-black text-white">${product.price?.toFixed(2)}</span>
          </div>

          <button
            onClick={handleAdd}
            disabled={!inStock}
            className={`p-2.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center gap-2
              ${added
                ? 'bg-green-500 text-white scale-95'
                : inStock
                  ? 'bg-brand-500/15 text-brand-400 hover:bg-brand-500 hover:text-white border border-brand-500/30 hover:border-transparent'
                  : 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
              }`}
          >
            {added ? <FiCheck className="w-4 h-4" /> : <HiOutlineShoppingBag className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </Link>
  );
}
