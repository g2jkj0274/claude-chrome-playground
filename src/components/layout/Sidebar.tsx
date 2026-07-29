import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '@/config/nav'

export function Sidebar() {
  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
      <div className="flex h-14 items-center border-b border-neutral-200 px-4 dark:border-neutral-800">
        <span className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
          AgentBench
        </span>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-3" data-testid="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            data-testid={item.testId}
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                  : 'text-neutral-600 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-800'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
