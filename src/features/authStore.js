// Zustand store pour l'authentification
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const useAuthStore = create(persist((set) => ({
  user: null,
  token: null,
  setAuth: (user, token) => set({ user, token }),
  logout: () => set({ user: null, token: null }),
}), {
  name: 'pong-auth',
  storage: createJSONStorage(() => sessionStorage),
}));
