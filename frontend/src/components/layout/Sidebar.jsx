import { NavLink } from 'react-router-dom'
import {
  Activity,
  BarChart3,
  ClipboardPlus,
  ClipboardList,
  LayoutDashboard,
  ShieldCheck,
  Stethoscope,
  ArrowLeft,
} from 'lucide-react'
import { NAV_ITEMS, THEME } from '../../utils/theme.js'

const ICONS = {
  dashboard: LayoutDashboard,
  'add-patient': ClipboardPlus,
  queues: ClipboardList,
  doctor: Stethoscope,
  analytics: BarChart3,
  about: Activity,
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={[
          'fixed inset-0 z-40 bg-ink/30 backdrop-blur-[1px] transition-opacity lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={[
          'fixed inset-y-0 left-0 z-50 w-72 transform border-r border-teal-700 bg-teal-800 shadow-panel-sm transition-transform lg:static lg:z-auto lg:w-72 lg:translate-x-0 lg:shadow-none',
          open ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
        aria-label="Sidebar"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-teal-700/50 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-400 text-teal-900 shadow-lg shadow-teal-500/30">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-tight text-white">{THEME.appName}</p>
                <p className="text-xs text-teal-300">Smart clinic operations</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-teal-600 bg-teal-700 px-2.5 py-1.5 text-xs font-medium text-teal-200 transition-colors hover:text-white lg:hidden"
            >
              Close
            </button>
          </div>

          <nav className="flex-1 px-3 py-3">
            <NavLink
              to="/"
              className="mb-6 flex items-center justify-center gap-2 rounded-xl border border-teal-400/30 bg-teal-700 px-4 py-2.5 text-sm font-semibold text-teal-50 shadow-sm transition-all hover:bg-teal-600 hover:text-white w-full"
            >
              <ArrowLeft className="h-4 w-4" />
              Exit to Landing Page
            </NavLink>
            <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-teal-300">
              Workspace
            </p>
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = ICONS[item.key]
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        [
                          'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                          isActive
                            ? 'bg-teal-700 text-white shadow-sm'
                            : 'text-teal-200 hover:bg-teal-900/40 hover:text-white',
                        ].join(' ')
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {Icon ? (
                            <Icon
                              className={[
                                'h-5 w-5',
                                isActive ? 'text-teal-200' : 'text-teal-400 group-hover:text-teal-200',
                              ].join(' ')}
                              aria-hidden="true"
                            />
                          ) : null}
                          <span>{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="border-t border-teal-700/50 p-5 bg-teal-800/80">
            <div className="rounded-xl border border-teal-600/50 bg-teal-700/50 p-4">
              <p className="text-xs font-semibold text-teal-200">Prototype status</p>
              <p className="mt-1 text-xs leading-relaxed text-teal-100">
                Queue engine and reporting pipeline active for simulation demo.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}