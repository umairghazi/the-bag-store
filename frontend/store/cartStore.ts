import { create } from 'zustand';
import { cartAPI } from '@/lib/api';
import { CartItem } from '@/types';

interface CartState {
  items: CartItem[];
  total: number;
  totalItems: number;
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addToCart: (productId: string) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  emptyCart: () => Promise<void>;
  getCartCount: () => Promise<number>;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  total: 0,
  totalItems: 0,
  isLoading: false,

  fetchCart: async () => {
    try {
      set({ isLoading: true });
      const response = await cartAPI.get();
      set({
        items: response.items,
        total: response.total,
        totalItems: response.totalItems,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      // If unauthorized, cart is empty
      set({ items: [], total: 0, totalItems: 0 });
    }
  },

  addToCart: async (productId: string) => {
    try {
      await cartAPI.add(productId);
      await get().fetchCart();
      await get().getCartCount();
    } catch (error) {
      throw error;
    }
  },

  removeFromCart: async (productId: string) => {
    try {
      await cartAPI.remove(productId);
      await get().fetchCart();
      await get().getCartCount();
    } catch (error) {
      throw error;
    }
  },

  emptyCart: async () => {
    try {
      await cartAPI.empty();
      set({ items: [], total: 0, totalItems: 0 });
      await get().getCartCount();
    } catch (error) {
      throw error;
    }
  },

  getCartCount: async () => {
    try {
      const response = await cartAPI.getCount();
      set({ totalItems: response.total });
      return response.total;
    } catch (error) {
      return 0;
    }
  },
}));
