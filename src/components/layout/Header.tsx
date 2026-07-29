import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'

export function Header() {
  const email = useAuthStore((state) => state.email)
  const logout = useAuthStore((state) => state.logout)
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-4 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="text-sm text-neutral-500 dark:text-neutral-400">
        사내 운영 관리자 대시보드
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          data-testid="theme-toggle"
          onClick={toggleTheme}
          className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
        >
          {theme === 'dark' ? '☀️ 라이트 모드' : '🌙 다크 모드'}
        </button>
        <span
          data-testid="current-user-email"
          className="text-sm text-neutral-600 dark:text-neutral-300"
        >
          {email}
        </span>
        <button
          type="button"
          data-testid="logout-button"
          onClick={handleLogout}
          className="rounded-md bg-neutral-900 px-3 py-1.5 text-sm text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
        >
          로그아웃
        </button>
      </div>
    </header>
  )
}
