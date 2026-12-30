import { create } from "zustand";

export const useAuth = create((set) => ({
  user: null,
  accessToken: null, // chỉ giữ trong bộ nhớ, không lưu localStorage
  ready: false,
  setSession: ({ user, accessToken }) =>
    set({ user, accessToken, ready: true }),
  clear: () => set({ user: null, accessToken: null, ready: true }),
}));
