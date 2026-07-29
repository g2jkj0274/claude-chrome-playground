import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const DEMO_EMAIL = 'demo@agentbench.io'
const DEMO_PASSWORD = 'demo1234'

interface AuthState {
  isAuthenticated: boolean
  email: string | null
  login: (email: string, password: string) => boolean
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      email: null,
      login: (email, password) => {
        if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
          set({ isAuthenticated: true, email })
          return true
        }
        return false
      },
      logout: () => set({ isAuthenticated: false, email: null }),
    }),
    { name: 'agentbench-auth' },
  ),
)
