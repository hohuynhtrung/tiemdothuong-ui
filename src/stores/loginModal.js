import { create } from "zustand";

export const useLoginModal = create((set) => ({
  from: null, // khác null nghĩa là modal đang mở
  show: (from) => set({ from }),
  close: () => set({ from: null }),
}));
