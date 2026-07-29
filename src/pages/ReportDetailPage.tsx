import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchReportItemById, type ReportItem } from '@/lib/mockApi'

export function ReportDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [item, setItem] = useState<ReportItem | null | undefined>(undefined)

  useEffect(() => {
    if (!id) return
    fetchReportItemById(id).then(setItem)
  }, [id])

  if (item === undefined) {
    return (
      <p data-testid="report-detail-loading" className="p-6 text-sm text-neutral-500">
        불러오는 중...
      </p>
    )
  }

  if (item === null) {
    return (
      <p data-testid="report-detail-not-found" className="p-6 text-sm text-neutral-500">
        항목을 찾을 수 없습니다.
      </p>
    )
  }

  return (
    <div
      data-testid="page-report-detail"
      className="mx-auto max-w-md space-y-4 rounded-lg border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <h1 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
        {item.title}
      </h1>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-neutral-500">지역</dt>
          <dd data-testid="report-detail-region">{item.region}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-neutral-500">담당자</dt>
          <dd data-testid="report-detail-manager">{item.manager}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-neutral-500">금액</dt>
          <dd data-testid="report-detail-amount" className="font-semibold">
            {item.amount.toLocaleString('ko-KR')}원
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-neutral-500">확인 코드</dt>
          <dd data-testid="report-detail-code" className="font-mono">
            {item.code}
          </dd>
        </div>
      </dl>
    </div>
  )
}
