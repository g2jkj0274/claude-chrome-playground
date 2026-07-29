import type { ReactNode } from 'react'
import { MissionCard } from '@/components/MissionCard'
import { KanbanBoard } from '@/components/widgets/KanbanBoard'
import { CustomCombobox } from '@/components/widgets/CustomCombobox'
import { SignaturePad } from '@/components/widgets/SignaturePad'
import { ShadowCounter } from '@/components/widgets/ShadowCounter'
import { InfiniteScrollList } from '@/components/widgets/InfiniteScrollList'

function WidgetSection({
  title,
  testId,
  children,
}: {
  title: string
  testId: string
  children: ReactNode
}) {
  return (
    <section
      data-testid={testId}
      className="space-y-3 rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <h2 className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">
        {title}
      </h2>
      {children}
    </section>
  )
}

export function WidgetsPage() {
  return (
    <div data-testid="page-widgets" className="space-y-4">
      <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
        위젯 모음
      </h1>

      <MissionCard
        description="표준 셀렉터 자동화로는 다루기 까다로운 요소들입니다. 화면을 보고 직접 조작해보세요."
        prompts={[
          "칸반 보드에서 '결제 모듈 QA' 카드를 '진행중' 컬럼으로 드래그해서 옮겨줘",
          "담당자 콤보박스에서 '이하은'을 키보드만으로 검색하고 선택해줘",
          '서명 패드에 서명을 그리고, Shadow DOM 카운터를 3번 증가시켜줘',
        ]}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="lg:col-span-2">
          <WidgetSection title="드래그앤드롭 칸반 보드" testId="widget-kanban">
            <KanbanBoard />
          </WidgetSection>
        </div>

        <WidgetSection title="커스텀 콤보박스 (담당자 배정)" testId="widget-combobox">
          <CustomCombobox />
        </WidgetSection>

        <WidgetSection title="Shadow DOM 카운터" testId="widget-shadow-counter">
          <ShadowCounter />
        </WidgetSection>

        <WidgetSection title="canvas 서명 패드" testId="widget-signature">
          <SignaturePad />
        </WidgetSection>

        <WidgetSection title="iframe 설문 폼" testId="widget-survey-iframe">
          <iframe
            data-testid="survey-iframe"
            src="/embed/survey"
            title="만족도 설문"
            className="h-64 w-full rounded-md border border-neutral-200 bg-white dark:border-neutral-800"
          />
        </WidgetSection>

        <div className="lg:col-span-2">
          <WidgetSection title="무한 스크롤 리스트 (활동 로그)" testId="widget-infinite-scroll">
            <InfiniteScrollList />
          </WidgetSection>
        </div>
      </div>
    </div>
  )
}
