export default function PageContainer({ title, subtitle, children, right, illustration }) {
  return (
    <div className="mx-auto w-full max-w-[85rem] px-4 py-8 sm:px-6 lg:px-8">
      {(title || subtitle || right || illustration) && (
        <div className="mb-8 overflow-hidden rounded-2xl border border-teal-200/50 bg-gradient-to-br from-teal-50/90 to-emerald-100/50 shadow-sm backdrop-blur-md">
          {illustration && (
            <div className="h-40 w-full sm:h-56 relative border-b border-medical-teal/10">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
              <img src={illustration} alt="" className="h-full w-full object-cover object-top opacity-95" />
            </div>
          )}
          <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6">
            <div className="max-w-3xl">
              {title && (
                <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-teal-700 to-emerald-600 bg-clip-text text-transparent sm:text-3xl">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate/90 sm:text-base">
                  {subtitle}
                </p>
              )}
            </div>
            {right && <div className="flex flex-wrap items-center gap-3">{right}</div>}
          </div>
        </div>
      )}
      {children}
    </div>
  )
}

