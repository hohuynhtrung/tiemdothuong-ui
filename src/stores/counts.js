import { create } from "zustand";

export const useCounts = create((set) => ({
  cart: 0,
  wishlist: 0,
  unread: 0,
  version: 0, // tăng lên để tải lại số đếm
  bump: () => set((s) => ({ version: s.version + 1 })),
}));
