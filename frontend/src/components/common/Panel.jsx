export default function Panel({
  title,
  subtitle,
  action,
  children,
  className = '',
  bodyClassName = '',
  headerClassName = '',
}) {
  return (
    <section
      className={[
        'overflow-hidden rounded-2xl border border-medical-teal/20 bg-teal-50/30 shadow-panel-sm transition-all hover:shadow-card-hover duration-300',
        className,
      ].join(' ')}
    >
      {(title || subtitle || action) && (
        <div
          className={[
            'flex flex-col gap-2 border-b border-medical-teal/10 bg-white/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between',
            headerClassName,
          ].join(' ')}
        >
          <div>
            {title ? (
              <h2 className="text-base font-medium tracking-tight text-ink">{title}</h2>
            ) : null}
            {subtitle ? (
              <p className="mt-1 text-sm leading-6 text-slate">{subtitle}</p>
            ) : null}
          </div>
          {action ? <div className="flex items-center gap-3">{action}</div> : null}
        </div>
      )}
      <div className={['px-5 py-5', bodyClassName].join(' ')}>{children}</div>
    </section>
  )
}

