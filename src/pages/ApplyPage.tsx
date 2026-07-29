import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  fetchCitiesByCountry,
  fetchCountries,
  type Country,
} from '@/lib/mockApi'
import { MissionCard } from '@/components/MissionCard'

const applySchema = z
  .object({
    applicantType: z.enum(['individual', 'business']),
    name: z.string().min(1, '이름을 입력해주세요.'),
    email: z.email('올바른 이메일 형식이 아닙니다.'),
    phone: z
      .string()
      .min(1, '연락처를 입력해주세요.')
      .regex(/^[0-9-]+$/, '숫자와 -만 입력할 수 있습니다.'),
    businessNumber: z.string().optional(),

    country: z.string().min(1, '국가를 선택해주세요.'),
    city: z.string().min(1, '도시를 선택해주세요.'),
    addressDetail: z.string().min(1, '상세 주소를 입력해주세요.'),

    plan: z.enum(['basic', 'pro', 'enterprise']),
    startDate: z.string().min(1, '시작일을 선택해주세요.'),
    options: z.array(z.string()),

    budget: z.string().min(1, '예산 범위를 선택해주세요.'),
    notes: z.string().optional(),

    agreeTerms: z.boolean(),
    agreePrivacy: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (
      data.applicantType === 'business' &&
      (!data.businessNumber || data.businessNumber.trim().length < 10)
    ) {
      ctx.addIssue({
        code: 'custom',
        message: '사업자번호 10자리를 정확히 입력해주세요.',
        path: ['businessNumber'],
      })
    }
    if (!data.agreeTerms) {
      ctx.addIssue({
        code: 'custom',
        message: '이용약관에 동의해야 신청할 수 있습니다.',
        path: ['agreeTerms'],
      })
    }
    if (!data.agreePrivacy) {
      ctx.addIssue({
        code: 'custom',
        message: '개인정보 수집에 동의해야 신청할 수 있습니다.',
        path: ['agreePrivacy'],
      })
    }
  })

type ApplyFormValues = z.infer<typeof applySchema>

const STEP_LABELS = [
  '신청자 정보',
  '주소 정보',
  '플랜 선택',
  '추가 정보',
  '확인 및 동의',
]

const PLAN_OPTIONS = [
  { value: 'basic', label: 'Basic — 월 9,900원' },
  { value: 'pro', label: 'Pro — 월 29,900원' },
  { value: 'enterprise', label: 'Enterprise — 별도 협의' },
] as const

const ADDON_OPTIONS = [
  { value: 'onboarding', label: '온보딩 지원' },
  { value: 'priority-support', label: '우선 기술지원' },
  { value: 'sla', label: 'SLA 보장' },
]

const BUDGET_OPTIONS = [
  { value: 'under-1m', label: '100만원 미만' },
  { value: '1m-5m', label: '100만원 ~ 500만원' },
  { value: 'over-5m', label: '500만원 이상' },
]

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{message}</p>
  )
}

const inputClass =
  'w-full rounded-md border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100'
const labelClass =
  'mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300'

export function ApplyPage() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [countries, setCountries] = useState<Country[]>([])
  const [cities, setCities] = useState<string[]>([])
  const [citiesLoading, setCitiesLoading] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    setValue,
    getValues,
    reset,
    formState: { errors },
  } = useForm<ApplyFormValues>({
    resolver: zodResolver(applySchema),
    mode: 'onBlur',
    shouldUnregister: false,
    defaultValues: {
      applicantType: 'individual',
      name: '',
      email: '',
      phone: '',
      businessNumber: '',
      country: '',
      city: '',
      addressDetail: '',
      plan: 'basic',
      startDate: '',
      options: [],
      budget: '',
      notes: '',
      agreeTerms: false,
      agreePrivacy: false,
    },
  })

  const applicantType = watch('applicantType')
  const country = watch('country')

  useEffect(() => {
    fetchCountries().then(setCountries)
  }, [])

  useEffect(() => {
    if (!country) {
      setCities([])
      return
    }
    setCitiesLoading(true)
    setValue('city', '')
    fetchCitiesByCountry(country).then((list) => {
      setCities(list)
      setCitiesLoading(false)
    })
  }, [country, setValue])

  function stepFields(n: number): (keyof ApplyFormValues)[] {
    switch (n) {
      case 1:
        return applicantType === 'business'
          ? ['applicantType', 'name', 'email', 'phone', 'businessNumber']
          : ['applicantType', 'name', 'email', 'phone']
      case 2:
        return ['country', 'city', 'addressDetail']
      case 3:
        return ['plan', 'startDate']
      case 4:
        return ['budget']
      case 5:
        return ['agreeTerms', 'agreePrivacy']
      default:
        return []
    }
  }

  async function handleNext() {
    const valid = await trigger(stepFields(step))
    if (valid) setStep((s) => Math.min(5, s + 1))
  }

  function handlePrev() {
    setStep((s) => Math.max(1, s - 1))
  }

  function onSubmit() {
    setSubmitted(true)
  }

  function handleRestart() {
    reset()
    setStep(1)
    setSubmitted(false)
  }

  if (submitted) {
    const values = getValues()
    return (
      <div data-testid="apply-success" className="mx-auto max-w-lg space-y-4">
        <div className="rounded-lg border border-green-300 bg-green-50 p-6 text-center dark:border-green-800 dark:bg-green-950/30">
          <p className="text-lg font-semibold text-green-800 dark:text-green-300">
            신청이 완료되었습니다 🎉
          </p>
          <p className="mt-1 text-sm text-green-700 dark:text-green-400">
            {values.name}님, {values.plan.toUpperCase()} 플랜 신청이
            접수되었습니다.
          </p>
        </div>
        <button
          type="button"
          data-testid="apply-restart"
          onClick={handleRestart}
          className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700"
        >
          새로 신청하기
        </button>
      </div>
    )
  }

  const countryName =
    countries.find((c) => c.code === getValues('country'))?.name ?? ''

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
        심사 신청
      </h1>

      <MissionCard
        description="5단계 마법사 폼을 처음부터 끝까지 자동으로 작성해보세요."
        prompts={[
          "신청자 유형을 '사업자'로 선택하고 사업자번호 '1234567890'을 입력한 뒤 나머지 정보를 채워서 5단계까지 진행해줘",
          "국가는 '대한민국', 도시는 목록이 로드되면 '서울'로 선택해줘",
          '마지막 단계에서 요약 내용을 확인하고 동의 체크박스 2개를 모두 체크한 뒤 제출해줘',
        ]}
      />

      <div
        data-testid="wizard-step-indicator"
        className="flex items-center justify-between"
      >
        {STEP_LABELS.map((label, i) => {
          const n = i + 1
          const active = n === step
          const done = n < step
          return (
            <div
              key={label}
              data-testid={`wizard-step-dot-${n}`}
              className="flex flex-1 flex-col items-center gap-1"
            >
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                  active
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : done
                      ? 'bg-green-600 text-white'
                      : 'bg-neutral-200 text-neutral-500 dark:bg-neutral-800'
                }`}
              >
                {done ? '✓' : n}
              </div>
              <span className="text-center text-[11px] text-neutral-500 dark:text-neutral-400">
                {label}
              </span>
            </div>
          )
        })}
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        data-testid="apply-form"
        className="space-y-4 rounded-lg border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950"
      >
        {step === 1 && (
          <div data-testid="wizard-step-1" className="space-y-4">
            <div>
              <label className={labelClass}>신청자 유형</label>
              <select
                {...register('applicantType')}
                data-testid="field-applicant-type"
                className={inputClass}
              >
                <option value="individual">개인</option>
                <option value="business">사업자</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>이름</label>
              <input
                {...register('name')}
                data-testid="field-name"
                className={inputClass}
              />
              <FieldError message={errors.name?.message} />
            </div>

            <div>
              <label className={labelClass}>이메일</label>
              <input
                {...register('email')}
                data-testid="field-email"
                className={inputClass}
              />
              <FieldError message={errors.email?.message} />
            </div>

            <div>
              <label className={labelClass}>연락처</label>
              <input
                {...register('phone')}
                data-testid="field-phone"
                placeholder="010-1234-5678"
                className={inputClass}
              />
              <FieldError message={errors.phone?.message} />
            </div>

            {applicantType === 'business' && (
              <div>
                <label className={labelClass}>사업자번호</label>
                <input
                  {...register('businessNumber')}
                  data-testid="field-business-number"
                  placeholder="1234567890"
                  className={inputClass}
                />
                <FieldError message={errors.businessNumber?.message} />
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div data-testid="wizard-step-2" className="space-y-4">
            <div>
              <label className={labelClass}>국가</label>
              <select
                {...register('country')}
                data-testid="field-country"
                className={inputClass}
              >
                <option value="">선택하세요</option>
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
              <FieldError message={errors.country?.message} />
            </div>

            <div>
              <label className={labelClass}>도시</label>
              <select
                {...register('city')}
                data-testid="field-city"
                disabled={!country || citiesLoading}
                className={`${inputClass} disabled:opacity-50`}
              >
                <option value="">
                  {citiesLoading ? '불러오는 중...' : '선택하세요'}
                </option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <FieldError message={errors.city?.message} />
            </div>

            <div>
              <label className={labelClass}>상세 주소</label>
              <input
                {...register('addressDetail')}
                data-testid="field-address-detail"
                className={inputClass}
              />
              <FieldError message={errors.addressDetail?.message} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div data-testid="wizard-step-3" className="space-y-4">
            <div>
              <label className={labelClass}>플랜 선택</label>
              <div className="space-y-2">
                {PLAN_OPTIONS.map((p) => (
                  <label
                    key={p.value}
                    className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"
                  >
                    <input
                      type="radio"
                      value={p.value}
                      {...register('plan')}
                      data-testid={`field-plan-${p.value}`}
                    />
                    {p.label}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className={labelClass}>시작일</label>
              <input
                type="date"
                {...register('startDate')}
                data-testid="field-start-date"
                className={inputClass}
              />
              <FieldError message={errors.startDate?.message} />
            </div>

            <div>
              <label className={labelClass}>부가 옵션</label>
              <div className="space-y-2">
                {ADDON_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"
                  >
                    <input
                      type="checkbox"
                      value={opt.value}
                      {...register('options')}
                      data-testid={`field-option-${opt.value}`}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div data-testid="wizard-step-4" className="space-y-4">
            <div>
              <label className={labelClass}>예산 범위</label>
              <select
                {...register('budget')}
                data-testid="field-budget"
                className={inputClass}
              >
                <option value="">선택하세요</option>
                {BUDGET_OPTIONS.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
              <FieldError message={errors.budget?.message} />
            </div>

            <div>
              <label className={labelClass}>특이사항</label>
              <textarea
                {...register('notes')}
                data-testid="field-notes"
                rows={4}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {step === 5 && (
          <div data-testid="wizard-step-5" className="space-y-4">
            <div
              data-testid="wizard-summary"
              className="space-y-1 rounded-md bg-neutral-50 p-4 text-sm dark:bg-neutral-900"
            >
              <p>
                <span className="text-neutral-500">신청자 유형: </span>
                {applicantType === 'business' ? '사업자' : '개인'}
              </p>
              <p>
                <span className="text-neutral-500">이름: </span>
                {getValues('name')}
              </p>
              <p>
                <span className="text-neutral-500">이메일: </span>
                {getValues('email')}
              </p>
              <p>
                <span className="text-neutral-500">연락처: </span>
                {getValues('phone')}
              </p>
              <p>
                <span className="text-neutral-500">주소: </span>
                {countryName} {getValues('city')} {getValues('addressDetail')}
              </p>
              <p>
                <span className="text-neutral-500">플랜: </span>
                {getValues('plan')}
              </p>
              <p>
                <span className="text-neutral-500">시작일: </span>
                {getValues('startDate')}
              </p>
              <p>
                <span className="text-neutral-500">예산: </span>
                {getValues('budget')}
              </p>
            </div>

            <label className="flex items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300">
              <input
                type="checkbox"
                {...register('agreeTerms')}
                data-testid="field-agree-terms"
                className="mt-0.5"
              />
              (필수) 이용약관에 동의합니다.
            </label>
            <FieldError message={errors.agreeTerms?.message} />

            <label className="flex items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300">
              <input
                type="checkbox"
                {...register('agreePrivacy')}
                data-testid="field-agree-privacy"
                className="mt-0.5"
              />
              (필수) 개인정보 수집 및 이용에 동의합니다.
            </label>
            <FieldError message={errors.agreePrivacy?.message} />
          </div>
        )}

        <div className="flex justify-between pt-2">
          <button
            type="button"
            data-testid="wizard-prev"
            onClick={handlePrev}
            disabled={step === 1}
            className="rounded-md border border-neutral-300 px-4 py-2 text-sm disabled:opacity-40 dark:border-neutral-700"
          >
            이전
          </button>

          {step < 5 ? (
            <button
              type="button"
              data-testid="wizard-next"
              onClick={handleNext}
              className="rounded-md bg-neutral-900 px-4 py-2 text-sm text-white dark:bg-neutral-100 dark:text-neutral-900"
            >
              다음
            </button>
          ) : (
            <button
              type="submit"
              data-testid="wizard-submit"
              className="rounded-md bg-neutral-900 px-4 py-2 text-sm text-white dark:bg-neutral-100 dark:text-neutral-900"
            >
              제출
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
