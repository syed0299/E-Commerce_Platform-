import { create } from 'zustand';
import axios from 'axios';
import { useAuthStore } from './authStore';

const API = 'http://localhost:5757';

export const useStatsStore = create((set) => ({
  stats: { totalRevenue: 0, totalProducts: 0, totalOrders: 0, totalUsers: 0 },
  loading: false,
  fetchStats: async () => {
    set({ loading: true });
    try {
      const token = useAuthStore.getState().token;
      const res = await axios.get(`${API}/api/admin/stats`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set({ stats: res.data });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      set({ loading: false });
    }
  }
}));
