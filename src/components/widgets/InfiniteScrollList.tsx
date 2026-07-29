import { useEffect, useRef, useState, type UIEvent } from 'react'
import { fetchActivityLog, type ActivityLogEntry } from '@/lib/mockApi'

const PAGE_SIZE = 20

export function InfiniteScrollList() {
  const [items, setItems] = useState<ActivityLogEntry[]>([])
  const [hasMore, setHasMore] = useState(true)
  const [loading, setLoading] = useState(false)
  const offsetRef = useRef(0)
  const loadingRef = useRef(false)
  const initialLoadStartedRef = useRef(false)

  function loadMore() {
    if (loadingRef.current || !hasMore) return
    loadingRef.current = true
    setLoading(true)
    fetchActivityLog(offsetRef.current, PAGE_SIZE).then((res) => {
      setItems((prev) => [...prev, ...res.items])
      offsetRef.current += res.items.length
      setHasMore(res.hasMore)
      loadingRef.current = false
      setLoading(false)
    })
  }

  useEffect(() => {
    if (initialLoadStartedRef.current) return
    initialLoadStartedRef.current = true
    loadMore()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleScroll(e: UIEvent<HTMLDivElement>) {
    const el = e.currentTarget
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 40) {
      loadMore()
    }
  }

  return (
    <div
      data-testid="infinite-scroll-list"
      onScroll={handleScroll}
      className="h-64 overflow-y-auto rounded-md border border-neutral-200 dark:border-neutral-800"
    >
      <ul className="divide-y divide-neutral-100 dark:divide-neutral-800">
        {items.map((entry) => (
          <li
            key={entry.id}
            data-testid={`infinite-scroll-item-${entry.id}`}
            className="px-3 py-2 text-sm"
          >
            <span className="font-medium text-neutral-800 dark:text-neutral-100">
              {entry.actor}
            </span>{' '}
            <span className="text-neutral-500 dark:text-neutral-400">
              {entry.message}
            </span>
            <span className="ml-2 text-xs text-neutral-400">
              {entry.timestamp.slice(0, 16).replace('T', ' ')}
            </span>
          </li>
        ))}
      </ul>
      {loading && (
        <p
          data-testid="infinite-scroll-loading"
          className="px-3 py-2 text-center text-xs text-neutral-400"
        >
          불러오는 중...
        </p>
      )}
      {!hasMore && (
        <p className="px-3 py-2 text-center text-xs text-neutral-400">
          마지막 항목입니다.
        </p>
      )}
    </div>
  )
}
