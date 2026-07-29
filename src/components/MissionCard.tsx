interface MissionCardProps {
  prompts: string[]
  description?: string
}

export function MissionCard({ prompts, description }: MissionCardProps) {
  return (
    <div
      data-testid="mission-card"
      className="rounded-lg border border-amber-300 bg-amber-50 p-4 dark:border-amber-700/50 dark:bg-amber-950/30"
    >
      <p className="mb-2 text-sm font-semibold text-amber-800 dark:text-amber-300">
        🎯 시연 미션 — 아래 프롬프트를 그대로 에이전트에게 입력해보세요
      </p>
      {description && (
        <p className="mb-3 text-sm text-amber-900/80 dark:text-amber-200/80">
          {description}
        </p>
      )}
      <ul className="space-y-2">
        {prompts.map((prompt) => (
          <li key={prompt}>
            <pre className="overflow-x-auto rounded-md bg-neutral-900 p-3 text-xs text-neutral-100 dark:bg-black">
              <code>{prompt}</code>
            </pre>
          </li>
        ))}
      </ul>
    </div>
  )
}
