import { create } from 'zustand';
import axios from 'axios';
import { useAuthStore } from './authStore';

const API = 'http://localhost:5757';

export const useOrderStore = create((set) => ({
  userOrders: [],
  adminOrders: [],
  loading: false,
  fetchUserOrders: async () => {
    set({ loading: true });
    try {
      const token = useAuthStore.getState().token;
      const res = await axios.get(`${API}/api/orders/my`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set({ userOrders: res.data || [] });
    } catch (error) {
      console.error('Failed to fetch user orders:', error);
    } finally {
      set({ loading: false });
    }
  },
  fetchAdminOrders: async () => {
    set({ loading: true });
    try {
      const token = useAuthStore.getState().token;
      const res = await axios.get(`${API}/api/orders/admin`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set({ adminOrders: res.data || [] });
    } catch (error) {
      console.error('Failed to fetch admin orders:', error);
    } finally {
      set({ loading: false });
    }
  }
}));
