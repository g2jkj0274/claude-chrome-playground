import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

const ASSIGNEES = [
  '김도윤',
  '이하은',
  '박서연',
  '최민준',
  '정지우',
  '한서준',
  '오예은',
  '강지호',
  '윤서윤',
  '임주원',
]

export function CustomCombobox() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [highlightIndex, setHighlightIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = ASSIGNEES.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase()),
  )

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  function selectOption(name: string) {
    setSelected(name)
    setQuery('')
    setOpen(false)
    inputRef.current?.blur()
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!open) {
        setOpen(true)
        return
      }
      setHighlightIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlightIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (open && filtered[highlightIndex]) {
        selectOption(filtered[highlightIndex])
      } else {
        setOpen(true)
      }
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <div ref={rootRef} data-testid="custom-combobox" className="relative w-64">
      <div
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls="combobox-listbox"
        className="flex items-center rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-900"
      >
        <input
          ref={inputRef}
          data-testid="combobox-input"
          value={open ? query : (selected ?? '')}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value)
            setSelected(null)
            setHighlightIndex(0)
            setOpen(true)
          }}
          onKeyDown={handleKeyDown}
          placeholder="담당자 검색..."
          className="w-full bg-transparent text-neutral-900 outline-none dark:text-neutral-100"
        />
        <span className="text-neutral-400">▾</span>
      </div>

      {open && (
        <ul
          id="combobox-listbox"
          role="listbox"
          data-testid="combobox-listbox"
          className="absolute z-10 mt-1 max-h-52 w-full overflow-y-auto rounded-md border border-neutral-200 bg-white shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-2 text-sm text-neutral-400">
              검색 결과가 없습니다.
            </li>
          ) : (
            filtered.map((name, i) => (
              <li
                key={name}
                role="option"
                aria-selected={i === highlightIndex}
                data-testid={`combobox-option-${name}`}
                onMouseEnter={() => setHighlightIndex(i)}
                onMouseDown={(e) => {
                  e.preventDefault()
                  selectOption(name)
                }}
                className={`cursor-pointer px-3 py-2 text-sm ${
                  i === highlightIndex
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-700 dark:text-neutral-200'
                }`}
              >
                {name}
              </li>
            ))
          )}
        </ul>
      )}

      {selected && (
        <p
          data-testid="combobox-selected-value"
          className="mt-1 text-xs text-neutral-500 dark:text-neutral-400"
        >
          선택됨: {selected}
        </p>
      )}
    </div>
  )
}
