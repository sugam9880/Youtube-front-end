import { create } from "zustand";

export const useToastStore = create((set, get) => ({
  toasts: [],
  show: (message, type = "success") => {
    const id = Date.now() + Math.random();
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }));
    setTimeout(() => get().dismiss(id), 3500);
  },
  dismiss: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

// use anywhere, even outside components: toast.success("Done")
export const toast = {
  success: (message) => useToastStore.getState().show(message, "success"),
  error: (message) => useToastStore.getState().show(message, "error"),
  info: (message) => useToastStore.getState().show(message, "info"),
};
