import { faker } from '@faker-js/faker'

// 데모 재현성을 위해 고정 시드 사용 — 새로고침해도 동일한 데이터셋 유지
faker.seed(20260729)

function delay<T>(factory: () => T): Promise<T> {
  const ms = 300 + Math.random() * (2500 - 300)
  return new Promise((resolve) => {
    setTimeout(() => resolve(factory()), ms)
  })
}

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'completed'
  | 'cancelled'

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  pending: '대기',
  processing: '처리중',
  shipped: '배송중',
  completed: '완료',
  cancelled: '취소',
}

export const ORDER_STATUSES = Object.keys(
  ORDER_STATUS_LABEL,
) as OrderStatus[]

export interface OrderItem {
  id: string
  productName: string
  quantity: number
  unitPrice: number
}

export interface Order {
  id: string
  orderNumber: string
  customerName: string
  customerEmail: string
  status: OrderStatus
  amount: number
  country: string
  createdAt: string
  items: OrderItem[]
}

function generateOrderItems(): OrderItem[] {
  const count = faker.number.int({ min: 1, max: 4 })
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    productName: faker.commerce.productName(),
    quantity: faker.number.int({ min: 1, max: 10 }),
    unitPrice: faker.number.int({ min: 5000, max: 300000 }),
  }))
}

function generateOrder(index: number): Order {
  const items = generateOrderItems()
  const amount = items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0,
  )

  return {
    id: faker.string.uuid(),
    orderNumber: `ORD-${String(20260000 + index).padStart(8, '0')}`,
    customerName: faker.person.fullName(),
    customerEmail: faker.internet.email().toLowerCase(),
    status: faker.helpers.arrayElement(ORDER_STATUSES),
    amount,
    country: faker.location.country(),
    createdAt: faker.date
      .between({ from: '2025-07-01', to: '2026-07-29' })
      .toISOString(),
    items,
  }
}

const ORDERS: Order[] = Array.from({ length: 520 }, (_, i) =>
  generateOrder(i),
)

export function fetchOrders(): Promise<Order[]> {
  return delay(() => ORDERS)
}

// ---------------------------------------------------------------------------
// Apply — country / city dependent dropdown
// ---------------------------------------------------------------------------

export interface Country {
  code: string
  name: string
}

const COUNTRIES: Country[] = [
  { code: 'KR', name: '대한민국' },
  { code: 'US', name: '미국' },
  { code: 'JP', name: '일본' },
  { code: 'CN', name: '중국' },
  { code: 'DE', name: '독일' },
  { code: 'GB', name: '영국' },
  { code: 'FR', name: '프랑스' },
  { code: 'SG', name: '싱가포르' },
  { code: 'AU', name: '호주' },
  { code: 'CA', name: '캐나다' },
]

const CITY_MAP: Record<string, string[]> = {
  KR: ['서울', '부산', '인천', '대구', '대전', '광주', '수원', '성남'],
  US: [
    'New York',
    'Los Angeles',
    'Chicago',
    'Houston',
    'San Francisco',
    'Seattle',
  ],
  JP: ['도쿄', '오사카', '요코하마', '나고야', '삿포로', '후쿠오카'],
  CN: ['베이징', '상하이', '광저우', '선전', '청두'],
  DE: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Cologne'],
  GB: ['London', 'Manchester', 'Birmingham', 'Edinburgh', 'Bristol'],
  FR: ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice'],
  SG: ['Singapore'],
  AU: ['Sydney', 'Melbourne', 'Brisbane', 'Perth'],
  CA: ['Toronto', 'Vancouver', 'Montreal', 'Calgary'],
}

export function fetchCountries(): Promise<Country[]> {
  return delay(() => COUNTRIES)
}

export function fetchCitiesByCountry(countryCode: string): Promise<string[]> {
  return delay(() => CITY_MAP[countryCode] ?? [])
}

// ---------------------------------------------------------------------------
// Report — cross-tab workflow
// ---------------------------------------------------------------------------

export interface ReportItem {
  id: string
  title: string
  region: string
  manager: string
  amount: number
  code: string
}

function generateReportItem(index: number): ReportItem {
  return {
    id: `RPT-${index + 1}`,
    title: `${faker.commerce.department()} 분기 실적`,
    region: faker.location.state(),
    manager: faker.person.fullName(),
    amount: faker.number.int({ min: 1_000_000, max: 80_000_000 }),
    code: faker.string.alphanumeric({ length: 6, casing: 'upper' }),
  }
}

const REPORT_ITEMS: ReportItem[] = Array.from({ length: 6 }, (_, i) =>
  generateReportItem(i),
)

export function fetchReportItems(): Promise<ReportItem[]> {
  return delay(() => REPORT_ITEMS)
}

export function fetchReportItemById(id: string): Promise<ReportItem | null> {
  return delay(() => REPORT_ITEMS.find((item) => item.id === id) ?? null)
}

// ---------------------------------------------------------------------------
// Widgets — infinite scroll activity log
// ---------------------------------------------------------------------------

export interface ActivityLogEntry {
  id: string
  actor: string
  message: string
  timestamp: string
}

const ACTIVITY_ACTIONS = [
  '주문을 생성했습니다',
  '상태를 변경했습니다',
  '댓글을 남겼습니다',
  '파일을 업로드했습니다',
  '승인 요청을 보냈습니다',
  '설정을 변경했습니다',
]

const ACTIVITY_LOG: ActivityLogEntry[] = Array.from({ length: 300 }, () => ({
  id: faker.string.uuid(),
  actor: faker.person.fullName(),
  message: faker.helpers.arrayElement(ACTIVITY_ACTIONS),
  timestamp: faker.date.recent({ days: 30 }).toISOString(),
}))

export function fetchActivityLog(
  offset: number,
  limit: number,
): Promise<{ items: ActivityLogEntry[]; hasMore: boolean }> {
  return delay(() => {
    const items = ACTIVITY_LOG.slice(offset, offset + limit)
    return { items, hasMore: offset + limit < ACTIVITY_LOG.length }
  })
}
