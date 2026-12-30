import { create } from "zustand";

export const useOverlay = create((set) => ({
  cartOpen: false,
  quickSlug: null,
  openCart: () => set({ cartOpen: true, quickSlug: null }),
  closeCart: () => set({ cartOpen: false }),
  openQuick: (slug) => set({ quickSlug: slug }),
  closeQuick: () => set({ quickSlug: null }),
}));
