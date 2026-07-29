export interface NavItem {
  to: string
  label: string
  testId: string
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/orders', label: '주문 데이터', testId: 'nav-orders' },
  { to: '/apply', label: '심사 신청', testId: 'nav-apply' },
  { to: '/widgets', label: '위젯 모음', testId: 'nav-widgets' },
  { to: '/debug', label: '디버그', testId: 'nav-debug' },
  { to: '/report', label: '리포트', testId: 'nav-report' },
  { to: '/pixel', label: '픽셀 QA', testId: 'nav-pixel' },
]
