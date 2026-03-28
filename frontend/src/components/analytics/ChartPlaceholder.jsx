export default function ChartPlaceholder({ title, icon: Icon }) {
  return (
    <div className="rounded-xl border border-mist-200 bg-gradient-to-b from-mist-50/95 to-soft-50 p-5 shadow-panel-sm ring-1 ring-ink/5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink">{title}</p>
          <p className="mt-1 text-sm text-slate">Reporting module (disabled until runtime).</p>
        </div>
        <div className="rounded-xl border border-soft-200 bg-soft-50 p-2 text-ink">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      <div className="mt-4 rounded-xl border border-mist-200 bg-white/75 p-4">
        <div className="grid gap-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate">Data status</p>
            <p className="text-xs font-semibold text-ink">Awaiting runtime metrics</p>
          </div>
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-3 h-2 rounded-full bg-soft-200" />
            <div className="col-span-5 h-2 rounded-full bg-soft-200" />
            <div className="col-span-4 h-2 rounded-full bg-soft-200" />
            <div className="col-span-6 h-2 rounded-full bg-soft-200" />
            <div className="col-span-4 h-2 rounded-full bg-soft-200" />
            <div className="col-span-2 h-2 rounded-full bg-soft-200" />
          </div>
          <div className="rounded-lg border border-dashed border-mist-200 bg-soft-50/80 px-3 py-6 text-center">
            <p className="text-sm font-semibold text-ink">No runtime data</p>
            <p className="mt-1 text-sm text-slate">
              Charts activate once the scheduler and analytics engine emit metrics.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

