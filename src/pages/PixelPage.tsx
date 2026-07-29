import { MissionCard } from '@/components/MissionCard'

const SPEC_ITEMS = [
  { label: '카드 배경색', value: '#FFFFFF' },
  { label: '카드 테두리', value: '1px solid #E5E7EB' },
  { label: '카드 모서리 반경', value: '12px' },
  { label: '카드 내부 여백', value: '24px' },
  { label: '제목 폰트 크기', value: '20px' },
  { label: '제목 색상', value: '#111827' },
  { label: '제목-설명 간격', value: '8px' },
  { label: '설명 폰트 크기', value: '14px' },
  { label: '설명 색상', value: '#6B7280' },
  { label: '배지 배경색', value: '#DCFCE7' },
  { label: '배지 글자색', value: '#166534' },
  { label: '버튼 배경색', value: '#2563EB' },
  { label: '버튼 글자색', value: '#FFFFFF' },
  { label: '버튼 모서리 반경', value: '6px' },
]

export function PixelPage() {
  return (
    <div data-testid="page-pixel" className="space-y-4">
      <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
        픽셀 QA
      </h1>

      <MissionCard
        description="왼쪽 디자인 스펙과 오른쪽 구현 카드를 대조해서 다른 부분을 모두 찾아보세요. (정확히 5곳이 다릅니다)"
        prompts={[
          '왼쪽 스펙과 오른쪽 카드 구현을 비교해서 다른 부분을 모두 찾아줘',
          '카드의 각 요소(제목, 설명, 배지, 버튼)의 실제 스타일 값을 읽어서 스펙 값과 하나씩 대조해줘',
          '찾은 차이점을 스펙에 맞게 고치려면 각각 어떤 값으로 바꿔야 하는지 알려줘',
        ]}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div
          data-testid="pixel-spec"
          className="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950"
        >
          <h2 className="mb-3 text-sm font-semibold text-neutral-700 dark:text-neutral-200">
            디자인 스펙
          </h2>
          <dl className="space-y-1.5 text-sm">
            {SPEC_ITEMS.map((item, i) => (
              <div
                key={item.label}
                data-testid={`pixel-spec-item-${i}`}
                className="flex items-center justify-between gap-3 border-b border-dashed border-neutral-100 py-1 dark:border-neutral-800"
              >
                <dt className="text-neutral-500 dark:text-neutral-400">
                  {item.label}
                </dt>
                <dd className="font-mono text-xs text-neutral-800 dark:text-neutral-100">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          data-testid="pixel-implementation"
          className="flex items-start justify-center rounded-lg border border-neutral-200 bg-neutral-100 p-8 dark:border-neutral-800 dark:bg-neutral-900"
        >
          {/* 구현 카드 — 스펙 값을 그대로 인라인 스타일로 재현 (일부는 의도적으로 다름) */}
          <div
            data-testid="pixel-card"
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              padding: '24px',
              width: '320px',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            }}
          >
            <p
              data-testid="pixel-card-title"
              style={{
                fontSize: '18px',
                color: '#111827',
                fontWeight: 600,
                marginBottom: '8px',
              }}
            >
              프로 플랜 업그레이드
            </p>
            <p
              data-testid="pixel-card-description"
              style={{
                fontSize: '14px',
                color: '#9CA3AF',
                marginBottom: '16px',
              }}
            >
              더 많은 기능과 우선 지원을 받아보세요.
            </p>
            <span
              data-testid="pixel-card-badge"
              style={{
                display: 'inline-block',
                backgroundColor: '#FEF9C3',
                color: '#166534',
                fontSize: '12px',
                padding: '2px 8px',
                borderRadius: '9999px',
                marginBottom: '16px',
              }}
            >
              추천
            </span>
            <button
              type="button"
              data-testid="pixel-card-button"
              style={{
                display: 'block',
                width: '100%',
                backgroundColor: '#2563EB',
                color: '#FFFFFF',
                fontSize: '14px',
                padding: '8px 16px',
                borderRadius: '9999px',
                border: 'none',
              }}
            >
              업그레이드
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
