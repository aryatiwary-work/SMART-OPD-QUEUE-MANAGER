export const THEME = {
  colors: {
    ink: '#0F172A',
    slate: '#334155',
    canvas: '#F8FAFC',
    softBg: '#F1F5F9',
    border: '#E2E8F0',
    medicalBlue: '#1D4ED8',
    teal: '#0F766E',
    softCyan: '#06B6D4',
    emergency: '#DC2626',
    warning: '#F59E0B',
    success: '#16A34A',
  },
  appName: 'Smart OPD Queue Manager',
  appTagline: 'OPD patient flow monitoring • MLFQ-inspired scheduling (academic prototype)',
}

export const URGENCY_LEVELS = [
  {
    key: 'emergency',
    label: 'Emergency',
    intent: 'danger',
    description: 'Immediate attention required',
    accentClass: 'text-accent-emergency bg-red-50 border-red-100',
  },
  {
    key: 'priority',
    label: 'Priority',
    intent: 'warning',
    description: 'Time-sensitive, elevated risk',
    accentClass: 'text-accent-warning bg-amber-50 border-amber-100',
  },
  {
    key: 'routine',
    label: 'Routine',
    intent: 'info',
    description: 'Standard OPD flow',
    accentClass: 'text-medical-teal bg-emerald-50 border-emerald-100',
  },
]

export const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', key: 'dashboard' },
  { to: '/patients/add', label: 'OPD Intake', key: 'add-patient' },
  { to: '/queues', label: 'Active Queues', key: 'queues' },
  { to: '/doctor', label: 'Consultation Station', key: 'doctor' },
  { to: '/analytics', label: 'Operations Reporting', key: 'analytics' },
  { to: '/about', label: 'Academic & Technical', key: 'about' },
]

export function formatMinutes(min) {
  if (typeof min !== 'number' || Number.isNaN(min)) return '--'
  if (min < 60) return `${Math.round(min)}m`
  const h = Math.floor(min / 60)
  const m = Math.round(min % 60)
  return `${h}h ${m}m`
}

