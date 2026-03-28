import { useState } from 'react'
import { ClipboardList, Play, Timer, UserRound, Waves } from 'lucide-react'
import PageContainer from '../components/common/PageContainer.jsx'
import Panel from '../components/common/Panel.jsx'
import StatusChip from '../components/common/StatusChip.jsx'
import PatientCard from '../components/patients/PatientCard.jsx'
import { useOpdSimulation } from '../context/OpdSimulationContext.jsx'
import { formatMinutes } from '../utils/theme.js'
import consultImg from '../assets/illustrations/consult.png'

function getUrgencyStyles(urgency) {
  if (urgency === 'emergency') return '!border-red-300 !bg-red-50/60'
  if (urgency === 'priority') return '!border-orange-300 !bg-orange-50/60'
  if (urgency === 'routine') return '!border-emerald-300 !bg-emerald-50/60'
  return ''
}

export default function DoctorConsolePage() {
  const {
    currentConsultation,
    nextUpPatient,
    queueCounts,
    startOrResumeConsultation,
    pauseConsultation,
    completeConsultation,
    schedulerConfig,
  } = useOpdSimulation()

  const currentPatient = currentConsultation
  const nextPatient = nextUpPatient
  const elapsedMins = currentPatient?.consultStartTime
    ? (Date.now() - new Date(currentPatient.consultStartTime).getTime()) / 60_000
    : null
  const [feedback, setFeedback] = useState(null)

async function onStart() {
  const result = await startOrResumeConsultation()
  if (!result.ok) setFeedback({ type: 'warning', message: result.error })
  else setFeedback(null)
}

async function onPause() {
  const result = await pauseConsultation()
  if (!result.ok) setFeedback({ type: 'warning', message: result.error })
  else setFeedback({ type: 'info', message: 'Consultation paused.' })
}

async function onComplete() {
  const result = await completeConsultation()
  if (!result.ok) setFeedback({ type: 'warning', message: result.error })
  else
    setFeedback({
      type: 'success',
      message: `${result.patient.patientId} consultation completed.`,
    })
}

  return (
    <PageContainer
      title="Consultation Station"
      subtitle="Clinician workflow: consultation session, next-up queue selection, and handoff snapshot."
      illustration={consultImg}
      right={
        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center gap-2 rounded-xl bg-medical-teal px-5 py-2.5 text-sm font-medium text-white shadow-panel-sm transition-all hover:bg-teal-700 hover:shadow-card-hover"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          Start / resume session
        </button>
      }
    >
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="grid gap-4 lg:col-span-7">
          {feedback ? (
            <StatusChip intent={feedback.type === 'warning' ? 'warning' : feedback.type}>
              {feedback.message}
            </StatusChip>
          ) : null}
          <Panel
            title="Current Consult"
            subtitle="Session view with dispatch source from MLFQ-inspired queue policy."
            action={<StatusChip intent="info">Consultation session</StatusChip>}
            className={`transition-colors duration-500 ${getUrgencyStyles(currentPatient?.urgencyLevel)}`}
            headerClassName={currentPatient ? 'bg-white/60' : ''}
          >
            {currentPatient ? (
              <PatientCard patient={currentPatient} />
            ) : (
              <div className="rounded-2xl border border-dashed border-medical-teal/30 bg-teal-50/20 px-4 py-12 text-center">
                <p className="text-sm font-semibold text-ink">No active consultation</p>
                <p className="mt-1 text-sm text-slate">
                  Start session to dispatch the next patient by priority.
                </p>
              </div>
            )}

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Timer, label: 'Elapsed time', value: formatMinutes(elapsedMins) },
                {
                  icon: Waves,
                  label: 'Consult slice',
                  value: `${schedulerConfig.defaultConsultSlice}m`,
                },
                {
                  icon: UserRound,
                  label: 'Assigned clinician',
                  value: currentPatient?.assignedDoctor ?? '—',
                },
              ].map((x) => (
                <div
                  key={x.label}
                  className="rounded-xl border border-medical-teal/20 bg-teal-50/40 p-5 transition-colors hover:bg-teal-50"
                >
                  <div className="flex items-center gap-2 text-medical-teal/80">
                    <x.icon className="h-4 w-4" aria-hidden="true" />
                    <p className="text-xs font-semibold tracking-wider uppercase text-slate">{x.label}</p>
                  </div>
                  <p className="mt-3 text-xl font-medium text-ink">{x.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onPause}
                className="rounded-xl border border-medical-teal/20 bg-teal-50/50 px-5 py-2.5 text-sm font-medium text-medical-teal transition-colors hover:bg-teal-50 hover:text-teal-700"
              >
                Pause session
              </button>
              <button
                type="button"
                onClick={onComplete}
                className="rounded-xl bg-medical-teal px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-teal-700"
              >
                Complete consult
              </button>
            </div>
          </Panel>
        </div>

        <div className="grid gap-4 lg:col-span-5">
          <Panel
            title="Next Up"
            subtitle="Next dispatch outcome (priority + aging policy; disabled until runtime)."
            action={<StatusChip intent="neutral">Waiting room</StatusChip>}
            className={`transition-colors duration-500 ${getUrgencyStyles(nextPatient?.urgencyLevel)}`}
            headerClassName={nextPatient ? 'bg-white/60' : ''}
          >
            {nextPatient ? (
              <PatientCard patient={nextPatient} />
            ) : (
              <div className="rounded-2xl border border-dashed border-mist-200 bg-white/50 px-4 py-12 text-center">
                <p className="text-sm font-semibold text-ink">No next patient</p>
                <p className="mt-1 text-sm text-slate">Queues are currently empty.</p>
              </div>
            )}
          </Panel>

          <Panel
            title="Queue Snapshot"
            subtitle="Counts only. Full queue manipulation is in Active Queues."
            action={
              <StatusChip intent="neutral">
                <span className="inline-flex items-center gap-1.5">
                  <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                  View-only
                </span>
              </StatusChip>
            }
          >
            <div className="grid gap-2 text-sm">
              {[
                ['Emergency', queueCounts.emergency],
                ['Priority', queueCounts.priority],
                ['Routine', queueCounts.routine],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between rounded-xl border border-mist-50 bg-mist-50/50 px-4 py-3 transition-colors hover:bg-mist-50"
                >
                  <span className="font-medium text-ink">{k}</span>
                  <span className="text-sm font-semibold text-ink">{v}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </PageContainer>
  )
}

