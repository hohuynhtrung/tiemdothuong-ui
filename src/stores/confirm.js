import { create } from "zustand";

export const useConfirm = create(() => ({ options: null }));
let resolver = null;

export function confirm(options) {
  resolver?.(false);
  useConfirm.setState({ options });
  return new Promise((resolve) => (resolver = resolve));
}

export function answer(value) {
  resolver?.(value);
  resolver = null;
  useConfirm.setState({ options: null });
}
