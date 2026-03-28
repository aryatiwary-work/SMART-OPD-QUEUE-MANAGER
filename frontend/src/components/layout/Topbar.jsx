import { Bell, CalendarDays, Clock, Menu, Users } from 'lucide-react'
import { useState, useEffect } from 'react'
import StatusChip from '../common/StatusChip.jsx'

export default function Topbar({ onMenuClick }) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b border-mist-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-5 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          className="rounded-lg border border-mist-100 bg-mist-50 p-2 text-ink transition-colors hover:bg-mist-100 lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex flex-1 items-center gap-4">
          <div className="hidden sm:block">
            <h1 className="text-sm font-semibold text-ink tracking-tight bg-gradient-to-r from-medical-teal to-teal-500 bg-clip-text text-transparent">
              Smart OPD Operating System
            </h1>
          </div>

          <div className="hidden flex-1 items-center justify-center gap-6 sm:flex">
            <StatusChip intent="info">
              <span className="inline-flex items-center gap-1.5 font-medium tracking-wide">
                <Clock className="h-3.5 w-3.5" />
                {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            </StatusChip>

            <StatusChip intent="neutral">
              <span className="inline-flex items-center gap-1.5 font-medium tracking-wide">
                <CalendarDays className="h-3.5 w-3.5" />
                {now.toLocaleDateString(undefined, {
                  weekday: 'short',
                  month: 'short',
                  day: '2-digit',
                })}
              </span>
            </StatusChip>
            
            <StatusChip intent="success">
              <span className="inline-flex items-center gap-1.5 font-medium tracking-wide">
                <Users className="h-3.5 w-3.5" />
                5 Doctors Active
              </span>
            </StatusChip>
          </div>
        </div>

        <button className="rounded-full border border-mist-100 bg-mist-50 p-2.5 text-slate transition-colors hover:bg-mist-100 hover:text-ink">
          <Bell className="h-5 w-5" />
        </button>
      </div>
    </header>
  )
}