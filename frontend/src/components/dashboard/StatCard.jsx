import { motion } from 'framer-motion'

export default function StatCard({ icon: Icon, label, value, hint, intent = 'neutral' }) {
  const intentStyles = {
    neutral: 'border-medical-teal/20 bg-teal-50/40 shadow-panel-sm',
    info: 'border-medical-teal/10 bg-medical-teal/5 shadow-panel-sm',
    success: 'border-accent-success/10 bg-accent-success/5 shadow-panel-sm',
    warning: 'border-accent-warning/10 bg-accent-warning/5 shadow-panel-sm',
    danger: 'border-accent-emergency/10 bg-accent-emergency/5 shadow-panel-sm',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className={[
        'rounded-2xl border p-5 transition-all hover:shadow-card-hover duration-300',
        intentStyles[intent] ?? intentStyles.neutral,
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate">
            {label}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">
            {value}
          </p>
          {hint && <p className="mt-1 text-xs text-slate">{hint}</p>}
        </div>
        {Icon ? (
          <div className="rounded-xl border border-medical-teal/20 bg-white/60 p-2.5 text-medical-teal shadow-sm">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        ) : null}
      </div>
    </motion.div>
  )
}

