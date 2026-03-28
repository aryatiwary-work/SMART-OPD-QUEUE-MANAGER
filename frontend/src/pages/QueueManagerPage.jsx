import { ArrowUpDown, Clock3, ShieldAlert } from 'lucide-react'
import PageContainer from '../components/common/PageContainer.jsx'
import Panel from '../components/common/Panel.jsx'
import StatusChip from '../components/common/StatusChip.jsx'
import PatientCard from '../components/patients/PatientCard.jsx'
import { useOpdSimulation } from '../context/OpdSimulationContext.jsx'
import queueImg from '../assets/illustrations/queue.png'

function sortByArrivalTime(patients = []) {
  return [...patients].sort((a, b) => {
    const aTime = new Date(a.arrivalTime).getTime()
    const bTime = new Date(b.arrivalTime).getTime()

    // invalid dates go last
    if (Number.isNaN(aTime) && Number.isNaN(bTime)) return 0
    if (Number.isNaN(aTime)) return 1
    if (Number.isNaN(bTime)) return -1

    return aTime - bTime
  })
}

function QueueColumn({ title, subtitle, tone, boxClass, headClass, patients }) {
  return (
    <div className={['flex h-full flex-col rounded-3xl border shadow-sm', boxClass].join(' ')}>
      <div className={['flex items-start justify-between gap-3 border-b px-5 py-4 backdrop-blur-md rounded-t-3xl', headClass].join(' ')}>
        <div>
          <p className="text-sm font-semibold tracking-tight text-ink">{title}</p>
          <p className="mt-1 text-xs text-slate">{subtitle}</p>
        </div>
        <span
          className={[
            'rounded-full border px-2.5 py-1 text-xs font-medium tracking-wide',
            tone,
          ].join(' ')}
        >
          {patients.length} in queue
        </span>
      </div>

      <div className="px-4 py-4">
        {patients.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-white/40 bg-white/20 px-4 py-12 text-center">
            <p className="text-sm font-semibold text-ink">No patients</p>
            <p className="mt-1 text-sm text-slate">This queue is currently empty.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {patients.map((p) => (
              <PatientCard key={p.id} patient={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function QueueManagerPage() {
  const { queues, queueCounts, schedulerConfig, runSimulationTick } = useOpdSimulation()

  // Always sort queues by arrival time so display matches scheduling logic
  const emergencyQueue = sortByArrivalTime(queues?.emergencyQueue || [])
  const priorityQueue = sortByArrivalTime(queues?.priorityQueue || [])
  const routineQueue = sortByArrivalTime(queues?.routineQueue || [])

  const emergencyCount = emergencyQueue.length
  const priorityCount = priorityQueue.length
  const routineCount = routineQueue.length
  const total = emergencyCount + priorityCount + routineCount

  const promoted = priorityQueue.filter((p) => p.agingPromoted).length

  return (
    <PageContainer
      title="Active Queues"
      subtitle="Live OPD waiting-room view with queue-level panels and active escalation monitoring."
      illustration={queueImg}
      right={
        <button
          type="button"
          onClick={runSimulationTick}
          className="inline-flex items-center gap-2 rounded-xl border border-medical-teal bg-medical-teal px-5 py-2.5 text-sm font-semibold text-white shadow-panel-sm transition-colors hover:bg-teal-700"
        >
          <ArrowUpDown className="h-4 w-4" aria-hidden="true" />
          Run aging evaluation
        </button>
      }
    >
      <Panel
        title="OPD Queue Board"
        subtitle="Emergency gets immediate attention; routine remains fair through aging-based escalation."
        action={
          <div className="flex items-center gap-2">
            <StatusChip intent="danger">
              <span className="inline-flex items-center gap-1.5">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                Dispatch monitor active
              </span>
            </StatusChip>
            <StatusChip intent="info">
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                Queue aging watch: {schedulerConfig.agingThresholdMinutes}m
              </span>
            </StatusChip>
          </div>
        }
      >
        <div className="mb-4 grid gap-3 md:grid-cols-4">
          <div className="rounded-xl border border-mist-100 bg-white px-4 py-3 text-xs text-slate shadow-sm">
            <span className="font-semibold text-ink">Patients in system:</span> {total}
          </div>
          <div className="rounded-xl border border-mist-100 bg-white px-4 py-3 text-xs text-slate shadow-sm">
            <span className="font-semibold text-ink">Emergency:</span> {emergencyCount}
          </div>
          <div className="rounded-xl border border-mist-100 bg-white px-4 py-3 text-xs text-slate shadow-sm">
            <span className="font-semibold text-ink">Priority:</span> {priorityCount}
          </div>
          <div className="rounded-xl border border-mist-100 bg-white px-4 py-3 text-xs text-slate shadow-sm">
            <span className="font-semibold text-ink">Routine:</span> {routineCount}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-mist-50 bg-mist-50/50 px-4 py-3 text-xs text-slate transition-colors hover:bg-mist-50">
            <span className="font-semibold text-ink">SLA intent:</span> Emergency (immediate), Priority (urgent), Routine (standard).
          </div>
          <div className="rounded-xl border border-mist-50 bg-mist-50/50 px-4 py-3 text-xs text-slate transition-colors hover:bg-mist-50">
            <span className="font-semibold text-ink">Escalation:</span> Routine → Priority after aging threshold.
          </div>
          <div className="rounded-xl border border-mist-50 bg-mist-50/50 px-4 py-3 text-xs text-slate transition-colors hover:bg-mist-50">
            <span className="font-semibold text-ink">Escalated today:</span> {promoted} patient(s) promoted by aging.
          </div>
        </div>
      </Panel>

      <div className="mt-6 grid h-full gap-5 lg:grid-cols-3">
        <QueueColumn
          title="Emergency Queue"
          subtitle="Immediate response; preempts lower queues."
          tone="border-red-300 bg-red-100 text-red-700"
          boxClass="border-red-200 bg-red-50/60"
          headClass="border-red-200 bg-red-100/60"
          patients={emergencyQueue}
        />
        <QueueColumn
          title="Priority Queue"
          subtitle="Time-sensitive cases; elevated priority."
          tone="border-orange-300 bg-orange-100 text-orange-700"
          boxClass="border-orange-200 bg-orange-50/60"
          headClass="border-orange-200 bg-orange-100/60"
          patients={priorityQueue}
        />
        <QueueColumn
          title="Routine Queue"
          subtitle="Standard OPD flow; protected by aging."
          tone="border-emerald-300 bg-emerald-100 text-emerald-700"
          boxClass="border-emerald-200 bg-emerald-50/60"
          headClass="border-emerald-200 bg-emerald-100/60"
          patients={routineQueue}
        />
      </div>
    </PageContainer>
  )
}