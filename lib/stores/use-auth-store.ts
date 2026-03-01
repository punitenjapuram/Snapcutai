import { create } from 'zustand'

export interface User {
  id: string
  name: string
  email: string
  plan: 'free' | 'pro' | 'business'
  credits: number
  maxCredits: number
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (userData: User) => void
  logout: () => void
  updateCredits: (count: number) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (userData) => set({ user: userData, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
  updateCredits: (count) =>
    set((state) => ({
      user: state.user ? { ...state.user, credits: count } : null,
    })),
}))
