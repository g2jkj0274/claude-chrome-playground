import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { fetchReportItems, type ReportItem } from '@/lib/mockApi'
import { MissionCard } from '@/components/MissionCard'

function formatWon(amount: number) {
  return `${amount.toLocaleString('ko-KR')}원`
}

export function ReportPage() {
  const [items, setItems] = useState<ReportItem[] | null>(null)
  const [amounts, setAmounts] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    fetchReportItems().then((list) => {
      setItems(list)
      setAmounts(Object.fromEntries(list.map((item) => [item.id, ''])))
    })
  }, [])

  const enteredTotal = useMemo(
    () =>
      Object.values(amounts).reduce((sum, value) => sum + (Number(value) || 0), 0),
    [amounts],
  )

  const actualTotal = useMemo(
    () => (items ? items.reduce((sum, item) => sum + item.amount, 0) : 0),
    [items],
  )

  const allCorrect =
    items !== null &&
    items.every((item) => Number(amounts[item.id]) === item.amount)

  function handleAmountChange(id: string, value: string) {
    setAmounts((prev) => ({ ...prev, [id]: value }))
    setSubmitted(false)
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div data-testid="page-report" className="space-y-4">
      <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
        리포트
      </h1>

      <MissionCard
        description="아래 목록의 각 항목을 새 탭에서 열어 금액을 확인한 다음, 원래 탭의 요약 표를 채워보세요."
        prompts={[
          '목록에 있는 항목을 전부 새 탭에서 열어서 각각의 금액을 확인해줘',
          '확인한 금액들을 원래 탭의 요약 표에 각각 입력하고 제출해줘',
          '입력된 합계와 실제 합계가 일치하는지 확인해줘',
        ]}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
          <table data-testid="report-list" className="w-full text-left text-sm">
            <thead className="bg-neutral-100 dark:bg-neutral-900">
              <tr>
                <th className="px-3 py-2 font-medium text-neutral-600 dark:text-neutral-300">
                  #
                </th>
                <th className="px-3 py-2 font-medium text-neutral-600 dark:text-neutral-300">
                  항목명
                </th>
                <th className="px-3 py-2 font-medium text-neutral-600 dark:text-neutral-300">
                  상세
                </th>
              </tr>
            </thead>
            <tbody>
              {items === null ? (
                <tr>
                  <td colSpan={3} className="px-3 py-6 text-center text-neutral-400">
                    불러오는 중...
                  </td>
                </tr>
              ) : (
                items.map((item, idx) => (
                  <tr
                    key={item.id}
                    data-testid={`report-list-row-${item.id}`}
                    className="border-t border-neutral-200 dark:border-neutral-800"
                  >
                    <td className="px-3 py-2 text-neutral-400">{idx + 1}</td>
                    <td className="px-3 py-2">{item.title}</td>
                    <td className="px-3 py-2">
                      <a
                        href={`/report/${item.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`report-detail-link-${item.id}`}
                        className="text-blue-600 underline hover:text-blue-800 dark:text-blue-400"
                      >
                        상세보기 (새 탭)
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <form
          onSubmit={handleSubmit}
          data-testid="report-summary-form"
          className="space-y-3 rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950"
        >
          <h2 className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">
            요약 입력
          </h2>

          {items?.map((item) => {
            const isCorrect = Number(amounts[item.id]) === item.amount
            return (
              <div key={item.id} className="flex items-center gap-2">
                <label
                  htmlFor={`summary-amount-${item.id}`}
                  className="flex-1 truncate text-sm text-neutral-600 dark:text-neutral-300"
                >
                  {item.title}
                </label>
                <input
                  id={`summary-amount-${item.id}`}
                  type="number"
                  data-testid={`summary-amount-${item.id}`}
                  value={amounts[item.id] ?? ''}
                  onChange={(e) => handleAmountChange(item.id, e.target.value)}
                  placeholder="금액"
                  className="w-32 rounded-md border border-neutral-300 px-2 py-1 text-right text-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
                />
                {submitted && (
                  <span
                    data-testid={`summary-check-${item.id}`}
                    className={isCorrect ? 'text-green-600' : 'text-red-600'}
                  >
                    {isCorrect ? '✓' : '✕'}
                  </span>
                )}
              </div>
            )
          })}

          <div className="flex items-center justify-between border-t border-neutral-200 pt-3 text-sm font-semibold text-neutral-800 dark:border-neutral-800 dark:text-neutral-100">
            <span>입력된 합계</span>
            <span data-testid="summary-total-amount">
              {formatWon(enteredTotal)}
            </span>
          </div>

          <button
            type="submit"
            data-testid="report-summary-submit"
            className="w-full rounded-md bg-neutral-900 px-3 py-2 text-sm text-white dark:bg-neutral-100 dark:text-neutral-900"
          >
            제출
          </button>

          {submitted && (
            <p
              data-testid="report-summary-result"
              className={`text-sm ${allCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}
            >
              {allCorrect
                ? `모든 금액이 정확합니다! 실제 총 합계: ${formatWon(actualTotal)}`
                : '일부 금액이 일치하지 않습니다. 각 탭에서 다시 확인해주세요.'}
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
