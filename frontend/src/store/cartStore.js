import { create } from 'zustand';
import axios from 'axios';

const API = 'http://localhost:5757';

export const useCartStore = create((set, get) => ({
  cart: (JSON.parse(localStorage.getItem('cart')) || []).filter(i => i?.product?.id),

  // Pull cart from backend DB and sync to local store
  fetchCart: async (token) => {
    if (!token) return;
    try {
      const res = await axios.get(`${API}/api/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const items = res.data?.items || [];
      const mapped = items.map(i => ({
        product: i.product,
        quantity: i.quantity,
      }));
      localStorage.setItem('cart', JSON.stringify(mapped));
      set({ cart: mapped });
    } catch (err) {
      console.error('fetchCart error:', err);
    }
  },

  addToCart: async (product) => {
    // Optimistic UI Update
    set((state) => {
      if (!product?.id) return state; // Guard against bad adds
      const existing = state.cart.find(i => i.product?.id === product.id);
      const newCart = existing
        ? state.cart.map(i => i.product?.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...state.cart, { product, quantity: 1 }];
      localStorage.setItem('cart', JSON.stringify(newCart));
      return { cart: newCart };
    });

    const token = localStorage.getItem('token');
    // Sync to Backend
    if (token) {
      try {
        await axios.post(`${API}/api/cart/add`, {
          productId: product.id,
          quantity: 1
        }, { headers: { Authorization: `Bearer ${token}` } });
      } catch (err) {
        console.error('Cart sync failed:', err);
      }
    }
  },

  removeFromCart: (productId) => set((state) => {
    const newCart = state.cart.filter(i => i.product?.id !== productId);
    localStorage.setItem('cart', JSON.stringify(newCart));
    return { cart: newCart };
  }),

  updateQuantity: (productId, quantity) => set((state) => {
    if (quantity <= 0) {
      const newCart = state.cart.filter(i => i.product?.id !== productId);
      localStorage.setItem('cart', JSON.stringify(newCart));
      return { cart: newCart };
    }
    const newCart = state.cart.map(i =>
      i.product?.id === productId ? { ...i, quantity } : i
    );
    localStorage.setItem('cart', JSON.stringify(newCart));
    return { cart: newCart };
  }),

  clearCart: () => {
    localStorage.removeItem('cart');
    set({ cart: [] });
  },
}));
