import { useEffect, useState } from 'react'
import { MissionCard } from '@/components/MissionCard'
import { ErrorBoundary } from '@/components/ErrorBoundary'

function CrashingWidget({ crash }: { crash: boolean }) {
  if (crash) {
    const response = undefined as unknown as { items: unknown[] }
    return <p>{response.items.length}</p>
  }
  return (
    <p
      data-testid="crash-widget-ok"
      className="text-sm text-neutral-500 dark:text-neutral-400"
    >
      위젯이 정상적으로 렌더링되고 있습니다.
    </p>
  )
}

export function DebugPage() {
  const [fetchStatus, setFetchStatus] = useState<string | null>(null)
  const [crash, setCrash] = useState(false)

  useEffect(() => {
    console.error(
      '[DebugPage] 결제 검증 실패: signature mismatch (orderId=ORD-20260042)',
    )
    console.error(
      "[DebugPage] TypeError: Cannot read properties of undefined (reading 'total')",
    )
    console.error('[DebugPage] WebSocket 연결 끊김: code 1006 (abnormal closure)')
    console.warn(
      '[DebugPage] Deprecated API 사용 감지: /v1/legacy-summary는 2026-09-01 이후 제거됩니다.',
    )
    console.warn('[DebugPage] 응답 지연 임계치 초과: 2380ms (기준 2000ms)')

    fetch('/api/does-not-exist', { headers: { Accept: 'application/json' } })
      .then((res) => {
        setFetchStatus(`${res.status} ${res.statusText || 'Not Found'}`)
      })
      .catch((err) => {
        setFetchStatus(`요청 실패: ${String(err)}`)
      })
  }, [])

  return (
    <div data-testid="page-debug" className="space-y-4">
      <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
        디버그
      </h1>

      <MissionCard
        description="콘솔과 네트워크 탭을 읽고 원인을 진단해보세요."
        prompts={[
          '이 페이지에서 콘솔에 찍힌 에러와 경고를 각각 몇 개씩, 어떤 내용인지 정리해줘',
          '네트워크 탭에서 실패한 요청의 URL과 상태 코드를 알려줘',
          "'런타임 에러 발생시키기' 버튼을 눌러서 어떤 에러 메시지가 뜨는지 확인하고, 폴백 UI가 보이면 '다시 시도'까지 눌러줘",
        ]}
      />

      <div className="space-y-2 rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
        <h2 className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">
          네트워크 상태
        </h2>
        <p
          data-testid="debug-fetch-status"
          className="font-mono text-xs text-neutral-600 dark:text-neutral-300"
        >
          GET /api/does-not-exist →{' '}
          {fetchStatus === null ? '요청 중...' : fetchStatus}
        </p>
      </div>

      <div className="space-y-3 rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
        <h2 className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">
          런타임 에러 &amp; ErrorBoundary
        </h2>
        <ErrorBoundary onReset={() => setCrash(false)}>
          <CrashingWidget crash={crash} />
        </ErrorBoundary>
        <button
          type="button"
          data-testid="trigger-runtime-error"
          onClick={() => setCrash(true)}
          className="rounded-md bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
        >
          런타임 에러 발생시키기
        </button>
      </div>
    </div>
  )
}
