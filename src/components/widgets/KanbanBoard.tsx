import { useState, type DragEvent } from 'react'

interface KanbanCard {
  id: string
  title: string
  assignee: string
}

type ColumnId = 'todo' | 'in-progress' | 'done'

const COLUMN_LABELS: Record<ColumnId, string> = {
  todo: '할 일',
  'in-progress': '진행중',
  done: '완료',
}

const COLUMNS: ColumnId[] = ['todo', 'in-progress', 'done']

const INITIAL_CARDS: Record<ColumnId, KanbanCard[]> = {
  todo: [
    { id: 'card-1', title: '결제 모듈 QA', assignee: '박서연' },
    { id: 'card-2', title: '온보딩 이메일 초안', assignee: '김도윤' },
    { id: 'card-3', title: 'API 레이트리밋 설계', assignee: '이하은' },
  ],
  'in-progress': [
    { id: 'card-4', title: '대시보드 리디자인', assignee: '최민준' },
    { id: 'card-5', title: '알림 설정 페이지', assignee: '정지우' },
  ],
  done: [{ id: 'card-6', title: '로그인 리팩터링', assignee: '한서준' }],
}

export function KanbanBoard() {
  const [columns, setColumns] =
    useState<Record<ColumnId, KanbanCard[]>>(INITIAL_CARDS)
  const [dragOverColumn, setDragOverColumn] = useState<ColumnId | null>(null)

  function handleDragStart(
    e: DragEvent<HTMLDivElement>,
    cardId: string,
    fromColumn: ColumnId,
  ) {
    e.dataTransfer.setData(
      'application/json',
      JSON.stringify({ cardId, fromColumn }),
    )
    e.dataTransfer.effectAllowed = 'move'
  }

  function handleDrop(e: DragEvent<HTMLDivElement>, toColumn: ColumnId) {
    e.preventDefault()
    setDragOverColumn(null)
    const raw = e.dataTransfer.getData('application/json')
    if (!raw) return
    const { cardId, fromColumn } = JSON.parse(raw) as {
      cardId: string
      fromColumn: ColumnId
    }
    if (fromColumn === toColumn) return

    setColumns((prev) => {
      const card = prev[fromColumn].find((c) => c.id === cardId)
      if (!card) return prev
      return {
        ...prev,
        [fromColumn]: prev[fromColumn].filter((c) => c.id !== cardId),
        [toColumn]: [...prev[toColumn], card],
      }
    })
  }

  return (
    <div
      data-testid="kanban-board"
      className="grid grid-cols-1 gap-4 sm:grid-cols-3"
    >
      {COLUMNS.map((col) => (
        <div
          key={col}
          data-testid={`kanban-column-${col}`}
          onDragOver={(e) => {
            e.preventDefault()
            setDragOverColumn(col)
          }}
          onDragLeave={() => setDragOverColumn(null)}
          onDrop={(e) => handleDrop(e, col)}
          className={`min-h-[200px] rounded-lg border p-3 transition-colors ${
            dragOverColumn === col
              ? 'border-blue-400 bg-blue-50 dark:bg-blue-950/30'
              : 'border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900'
          }`}
        >
          <h3 className="mb-2 text-sm font-semibold text-neutral-600 dark:text-neutral-300">
            {COLUMN_LABELS[col]} ({columns[col].length})
          </h3>
          <div className="space-y-2">
            {columns[col].map((card) => (
              <div
                key={card.id}
                data-testid={`kanban-card-${card.id}`}
                draggable
                onDragStart={(e) => handleDragStart(e, card.id, col)}
                className="cursor-grab rounded-md border border-neutral-200 bg-white p-2 text-sm shadow-sm active:cursor-grabbing dark:border-neutral-700 dark:bg-neutral-950"
              >
                <p className="font-medium text-neutral-800 dark:text-neutral-100">
                  {card.title}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  담당: {card.assignee}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
