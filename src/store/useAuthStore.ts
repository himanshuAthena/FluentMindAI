import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface LocalUser {
  name: string
  avatarEmoji: string
  goalMinutesPerDay: number
  createdAt: string
}

export interface AuthState {
  user: LocalUser | null
  isAuthenticated: boolean
  login: (name: string, avatarEmoji: string) => void
  updateGoal: (goalMinutesPerDay: number) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (name, avatarEmoji) =>
        set({
          user: { name, avatarEmoji, goalMinutesPerDay: 10, createdAt: new Date().toISOString() },
          isAuthenticated: true,
        }),
      updateGoal: (goalMinutesPerDay) =>
        set((state) => ({
          user: state.user ? { ...state.user, goalMinutesPerDay } : state.user,
        })),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: 'fluentmind-auth' },
  ),
)
