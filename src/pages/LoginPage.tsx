import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { MissionCard } from '@/components/MissionCard'

export function LoginPage() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  if (isAuthenticated) {
    const from =
      (location.state as { from?: { pathname: string } } | null)?.from
        ?.pathname ?? '/orders'
    return <Navigate to={from} replace />
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const ok = login(email, password)
    if (!ok) {
      setError('이메일 또는 비밀번호가 올바르지 않습니다.')
      return
    }
    setError(null)
    navigate('/orders', { replace: true })
  }

  return (
    <div className="flex min-h-full items-center justify-center bg-neutral-100 p-6 dark:bg-neutral-900">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            AgentBench
          </h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            사내 운영 관리자 대시보드에 로그인하세요
          </p>
        </div>

        <MissionCard
          description="로그인 후 세션이 유지되는지, 새 탭/새 로그인 시도에서도 이어지는지 확인해보세요."
          prompts={[
            'demo@agentbench.io / demo1234 로 로그인해줘',
            '로그인 성공 후 /orders 페이지로 이동했는지 확인해줘',
          ]}
        />

        <form
          onSubmit={handleSubmit}
          data-testid="login-form"
          className="space-y-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950"
        >
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
            >
              이메일
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              data-testid="login-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="demo@agentbench.io"
              className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:border-neutral-500 focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
            >
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              data-testid="login-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="demo1234"
              className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:border-neutral-500 focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
            />
          </div>

          {error && (
            <p
              data-testid="login-error"
              className="text-sm text-red-600 dark:text-red-400"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            data-testid="login-submit"
            className="w-full rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
          >
            로그인
          </button>
        </form>
      </div>
    </div>
  )
}
