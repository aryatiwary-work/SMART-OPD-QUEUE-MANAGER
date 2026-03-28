import { Clock3, User } from 'lucide-react'

const urgencyStyles = {
  emergency: 'border-accent-emergency/20 bg-accent-emergency/5 text-accent-emergency',
  priority: 'border-accent-warning/20 bg-accent-warning/5 text-accent-warning',
  routine: 'border-medical-teal/20 bg-medical-teal/5 text-medical-teal',
}

export default function PatientCard({ patient }) {
  const urgencyKey =
    patient.queueLevel ??
    String(patient.urgencyLevel ?? patient.urgency ?? 'routine').toLowerCase()
  const complaint = patient.chiefComplaint ?? patient.symptoms ?? ''
  const patientLabel = patient.patientId ?? patient.id
  const consultMins = patient.estimatedConsultTime ?? patient.estConsultMins ?? 0

  return (
    <div className="group rounded-2xl border border-medical-teal/20 bg-teal-50/50 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="flex items-start justify-between gap-3">
        <div className="px-4 pt-4">
          <p className="text-sm font-semibold tracking-tight text-ink">{patient.name}</p>
          <p className="mt-1 text-xs text-slate">
            <span className="font-semibold text-ink/80">{patientLabel}</span> • {patient.age} yrs
          </p>
        </div>
        <span
          className={[
            'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium tracking-wide',
            urgencyStyles[urgencyKey] ?? 'border-mist-100 bg-mist-50 text-slate',
          ].join(' ')}
        >
          {patient.urgencyLevel ?? patient.urgency ?? 'routine'}
        </span>
      </div>

      <div className="px-4 pb-4">
        <p className="mt-3 text-sm leading-6 text-slate">{complaint}</p>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate">
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-medical-teal/10 bg-medical-teal/5 px-2.5 py-2 transition-colors group-hover:bg-medical-teal/10">
            <User className="h-4 w-4 text-medical-teal/70" aria-hidden="true" />
            <span>Arrived {new Date(patient.arrivalTime).toLocaleTimeString()}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 justify-between rounded-xl border border-medical-teal/10 bg-medical-teal/5 px-2.5 py-2 transition-colors group-hover:bg-medical-teal/10">
            <span className="inline-flex items-center gap-1.5 text-slate">
              <Clock3 className="h-4 w-4 text-medical-teal/70" aria-hidden="true" />
              Est. consult
            </span>
            <span className="font-semibold text-ink">{consultMins}m</span>
          </div>
        </div>
      </div>
    </div>
  )
}

