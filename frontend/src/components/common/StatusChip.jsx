const INTENT_STYLES = {
  neutral: 'border-mist-100 bg-mist-50 text-slate',
  info: 'border-medical-teal/20 bg-medical-teal/5 text-medical-teal',
  success: 'border-accent-success/20 bg-accent-success/5 text-accent-success',
  warning: 'border-accent-warning/20 bg-accent-warning/5 text-accent-warning',
  danger: 'border-accent-emergency/20 bg-accent-emergency/5 text-accent-emergency',
  teal: 'border-medical-teal/20 bg-medical-teal/5 text-medical-teal',
}

export default function StatusChip({
  children,
  intent = 'neutral',
  className = '',
  leading,
}) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium tracking-wide',
        INTENT_STYLES[intent] ?? INTENT_STYLES.neutral,
        className,
      ].join(' ')}
    >
      {leading ? <span className="h-1.5 w-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  )
}

