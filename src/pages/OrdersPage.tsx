import { Fragment, useEffect, useMemo, useState } from 'react'
import {
  fetchOrders,
  ORDER_STATUS_LABEL,
  ORDER_STATUSES,
  type Order,
  type OrderStatus,
} from '@/lib/mockApi'
import { MissionCard } from '@/components/MissionCard'

type SortKey = 'orderNumber' | 'customerName' | 'status' | 'amount' | 'createdAt'
type SortDir = 'asc' | 'desc'

const PAGE_SIZE = 25

function formatCurrency(amount: number) {
  return `₩${amount.toLocaleString('ko-KR')}`
}

function formatDate(iso: string) {
  return iso.slice(0, 10)
}

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null)

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<OrderStatus | ''>('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [minAmount, setMinAmount] = useState('')
  const [maxAmount, setMaxAmount] = useState('')

  const [sortKey, setSortKey] = useState<SortKey>('createdAt')
  const [sortDir, setSortDir] = useState<SortDir>('desc')

  const [page, setPage] = useState(1)
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchOrders().then(setOrders)
  }, [])

  const filtered = useMemo(() => {
    if (!orders) return []

    const term = search.trim().toLowerCase()
    const min = minAmount === '' ? null : Number(minAmount)
    const max = maxAmount === '' ? null : Number(maxAmount)

    return orders.filter((order) => {
      if (status && order.status !== status) return false
      if (min !== null && order.amount < min) return false
      if (max !== null && order.amount > max) return false
      if (dateFrom && formatDate(order.createdAt) < dateFrom) return false
      if (dateTo && formatDate(order.createdAt) > dateTo) return false
      if (
        term &&
        !order.orderNumber.toLowerCase().includes(term) &&
        !order.customerName.toLowerCase().includes(term) &&
        !order.customerEmail.toLowerCase().includes(term)
      ) {
        return false
      }
      return true
    })
  }, [orders, search, status, dateFrom, dateTo, minAmount, maxAmount])

  const sorted = useMemo(() => {
    const list = [...filtered]
    list.sort((a, b) => {
      let cmp = 0
      if (sortKey === 'amount') cmp = a.amount - b.amount
      else if (sortKey === 'createdAt') cmp = a.createdAt.localeCompare(b.createdAt)
      else cmp = a[sortKey].localeCompare(b[sortKey])
      return sortDir === 'asc' ? cmp : -cmp
    })
    return list
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = sorted.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  function resetPage() {
    setPage(1)
  }

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  function toggleExpand(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const columns: { key: SortKey; label: string }[] = [
    { key: 'orderNumber', label: '주문번호' },
    { key: 'customerName', label: '고객명' },
    { key: 'status', label: '상태' },
    { key: 'amount', label: '금액' },
    { key: 'createdAt', label: '주문일' },
  ]

  return (
    <div data-testid="page-orders" className="space-y-4">
      <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
        주문 데이터
      </h1>

      <MissionCard
        description="필터 조합 후 데이터를 추출/집계해보세요."
        prompts={[
          "상태가 '완료'이고 금액이 100,000원 이상인 주문이 몇 건인지 알려줘",
          '2026년 1월 1일부터 3월 31일 사이 주문 중 금액이 가장 큰 상위 5건을 알려줘',
          "고객명에 '김'이 포함된 주문을 검색해서 총 금액 합계를 계산해줘",
        ]}
      />

      <div
        data-testid="orders-filters"
        className="grid grid-cols-2 gap-3 rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950 sm:grid-cols-3 lg:grid-cols-6"
      >
        <div className="lg:col-span-2">
          <label className="mb-1 block text-xs font-medium text-neutral-500 dark:text-neutral-400">
            검색어 (주문번호/고객명/이메일)
          </label>
          <input
            type="text"
            data-testid="filter-search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              resetPage()
            }}
            placeholder="검색..."
            className="w-full rounded-md border border-neutral-300 px-2 py-1.5 text-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-500 dark:text-neutral-400">
            상태
          </label>
          <select
            data-testid="filter-status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as OrderStatus | '')
              resetPage()
            }}
            className="w-full rounded-md border border-neutral-300 px-2 py-1.5 text-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
          >
            <option value="">전체</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {ORDER_STATUS_LABEL[s]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-500 dark:text-neutral-400">
            날짜 시작
          </label>
          <input
            type="date"
            data-testid="filter-date-from"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value)
              resetPage()
            }}
            className="w-full rounded-md border border-neutral-300 px-2 py-1.5 text-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-500 dark:text-neutral-400">
            날짜 끝
          </label>
          <input
            type="date"
            data-testid="filter-date-to"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value)
              resetPage()
            }}
            className="w-full rounded-md border border-neutral-300 px-2 py-1.5 text-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-500 dark:text-neutral-400">
            최소 금액
          </label>
          <input
            type="number"
            data-testid="filter-amount-min"
            value={minAmount}
            onChange={(e) => {
              setMinAmount(e.target.value)
              resetPage()
            }}
            placeholder="0"
            className="w-full rounded-md border border-neutral-300 px-2 py-1.5 text-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-500 dark:text-neutral-400">
            최대 금액
          </label>
          <input
            type="number"
            data-testid="filter-amount-max"
            value={maxAmount}
            onChange={(e) => {
              setMaxAmount(e.target.value)
              resetPage()
            }}
            placeholder="제한 없음"
            className="w-full rounded-md border border-neutral-300 px-2 py-1.5 text-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
          />
        </div>
      </div>

      <div
        data-testid="orders-summary"
        className="text-sm text-neutral-500 dark:text-neutral-400"
      >
        {orders === null
          ? '불러오는 중...'
          : `총 ${sorted.length}건 중 ${pageItems.length}건 표시 (전체 ${orders.length}건)`}
      </div>

      <div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
        <table
          data-testid="orders-table"
          className="w-full text-left text-sm"
        >
          <thead className="bg-neutral-100 dark:bg-neutral-900">
            <tr>
              <th className="w-8 px-3 py-2"></th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  data-testid={`sort-${col.key}`}
                  onClick={() => toggleSort(col.key)}
                  className="cursor-pointer select-none px-3 py-2 font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
                >
                  {col.label}
                  {sortKey === col.key ? (sortDir === 'asc' ? ' ▲' : ' ▼') : ''}
                </th>
              ))}
              <th className="px-3 py-2 font-medium text-neutral-600 dark:text-neutral-300">
                국가
              </th>
            </tr>
          </thead>
          <tbody>
            {orders === null ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-3 py-8 text-center text-neutral-400"
                >
                  주문 데이터를 불러오는 중입니다...
                </td>
              </tr>
            ) : pageItems.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-3 py-8 text-center text-neutral-400"
                >
                  조건에 맞는 주문이 없습니다.
                </td>
              </tr>
            ) : (
              pageItems.map((order) => {
                const expanded = expandedIds.has(order.id)
                return (
                  <Fragment key={order.id}>
                    <tr
                      data-testid={`order-row-${order.id}`}
                      className="border-t border-neutral-200 dark:border-neutral-800"
                    >
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          data-testid={`expand-toggle-${order.id}`}
                          onClick={() => toggleExpand(order.id)}
                          className="flex h-5 w-5 items-center justify-center rounded text-neutral-500 hover:bg-neutral-200 dark:hover:bg-neutral-800"
                          aria-label={expanded ? '접기' : '펼치기'}
                        >
                          {expanded ? '▾' : '▸'}
                        </button>
                      </td>
                      <td className="px-3 py-2 font-mono text-xs">
                        {order.orderNumber}
                      </td>
                      <td className="px-3 py-2">{order.customerName}</td>
                      <td className="px-3 py-2">
                        <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-xs dark:bg-neutral-800">
                          {ORDER_STATUS_LABEL[order.status]}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        {formatCurrency(order.amount)}
                      </td>
                      <td className="px-3 py-2">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-3 py-2">{order.country}</td>
                    </tr>
                    {expanded && (
                      <tr className="border-t border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">

                        <td colSpan={7} className="px-3 py-3">
                          <table
                            data-testid={`order-detail-${order.id}`}
                            className="w-full text-xs"
                          >
                            <thead>
                              <tr className="text-neutral-500 dark:text-neutral-400">
                                <th className="px-2 py-1 text-left">상품명</th>
                                <th className="px-2 py-1 text-right">수량</th>
                                <th className="px-2 py-1 text-right">단가</th>
                                <th className="px-2 py-1 text-right">소계</th>
                              </tr>
                            </thead>
                            <tbody>
                              {order.items.map((item) => (
                                <tr key={item.id}>
                                  <td className="px-2 py-1">
                                    {item.productName}
                                  </td>
                                  <td className="px-2 py-1 text-right">
                                    {item.quantity}
                                  </td>
                                  <td className="px-2 py-1 text-right">
                                    {formatCurrency(item.unitPrice)}
                                  </td>
                                  <td className="px-2 py-1 text-right">
                                    {formatCurrency(
                                      item.quantity * item.unitPrice,
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          data-testid="pagination-prev"
          disabled={currentPage <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm disabled:opacity-40 dark:border-neutral-700"
        >
          이전
        </button>
        <span
          data-testid="pagination-info"
          className="text-sm text-neutral-500 dark:text-neutral-400"
        >
          {currentPage} / {totalPages} 페이지
        </span>
        <button
          type="button"
          data-testid="pagination-next"
          disabled={currentPage >= totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm disabled:opacity-40 dark:border-neutral-700"
        >
          다음
        </button>
      </div>
    </div>
  )
}
