import { useState } from 'react'
import type { FormEvent } from 'react'

export function SurveyEmbedPage() {
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [rating, setRating] = useState('')
  const [comments, setComments] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div
        data-testid="survey-success"
        className="flex h-full items-center justify-center p-6 text-center"
      >
        <p className="text-sm font-medium text-green-700 dark:text-green-400">
          설문 제출이 완료되었습니다. 감사합니다!
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      data-testid="survey-embed-form"
      className="space-y-3 p-4 text-sm"
    >
      <h2 className="text-base font-semibold text-neutral-900">
        간단 만족도 설문
      </h2>

      <div>
        <label className="mb-1 block text-xs font-medium text-neutral-600">
          이름
        </label>
        <input
          data-testid="survey-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full rounded-md border border-neutral-300 px-2 py-1.5 text-sm"
        />
      </div>

      <div>
        <p className="mb-1 text-xs font-medium text-neutral-600">
          서비스 만족도 (1~5)
        </p>
        <div className="flex gap-3">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="flex items-center gap-1 text-xs">
              <input
                type="radio"
                name="rating"
                value={n}
                checked={rating === String(n)}
                onChange={(e) => setRating(e.target.value)}
                data-testid={`survey-rating-${n}`}
                required
              />
              {n}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-neutral-600">
          의견
        </label>
        <textarea
          data-testid="survey-comments"
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          rows={3}
          className="w-full rounded-md border border-neutral-300 px-2 py-1.5 text-sm"
        />
      </div>

      <button
        type="submit"
        data-testid="survey-submit"
        className="w-full rounded-md bg-neutral-900 px-3 py-1.5 text-sm text-white"
      >
        제출
      </button>
    </form>
  )
}
