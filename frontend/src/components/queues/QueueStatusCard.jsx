import { motion } from 'framer-motion'
import { formatMinutes } from '../../utils/theme.js'
import StatusChip from '../common/StatusChip.jsx'

export default function QueueStatusCard({
  title,
  subtitle,
  count,
  avgWaitMins,
  accent = 'medicalBlue',
}) {
  const accentMap = {
    medicalBlue: 'border-medical-blue/10 bg-medical-blue/5 shadow-panel-sm',
    teal: 'border-medical-sage/10 bg-medical-sage/5 shadow-panel-sm',
    emergency: 'border-accent-emergency/10 bg-accent-emergency/5 shadow-panel-sm',
    warning: 'border-accent-warning/10 bg-accent-warning/5 shadow-panel-sm',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className={[
        'rounded-2xl border p-5 transition-all hover:shadow-card-hover duration-300',
        accentMap[accent] ?? accentMap.medicalBlue,
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink">{title}</p>
          {subtitle && <p className="mt-1 text-xs text-slate">{subtitle}</p>}
        </div>
        <div className="text-right">
          <p className="text-2xl font-semibold tracking-tight text-ink">{count}</p>
          <div className="mt-2 flex justify-end">
            <StatusChip intent="neutral">Avg wait {formatMinutes(avgWaitMins)}</StatusChip>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

