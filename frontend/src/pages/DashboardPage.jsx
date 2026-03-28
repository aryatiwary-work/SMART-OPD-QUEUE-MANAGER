import {
  Activity,
  AlarmClock,
  ArrowUpRight,
  CircleCheck,
  ClipboardList,
  Stethoscope,
  Users,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import PageContainer from '../components/common/PageContainer.jsx'
import Panel from '../components/common/Panel.jsx'
import StatusChip from '../components/common/StatusChip.jsx'
import StatCard from '../components/dashboard/StatCard.jsx'
import QueueStatusCard from '../components/queues/QueueStatusCard.jsx'
import { useOpdSimulation } from '../context/OpdSimulationContext.jsx'
import { formatMinutes } from '../utils/theme.js'
import dashboardImg from '../assets/illustrations/dashboard.png'

function SmallButton({ children, onClick, highlight }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        highlight
          ? "rounded-xl border border-medical-teal bg-medical-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 shadow-panel-sm"
          : "rounded-xl border border-medical-teal/20 bg-white/80 px-4 py-2.5 text-sm font-medium text-medical-teal transition-colors hover:bg-teal-50"
      }
    >
      {children}
    </button>
  )
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const {
    queues,
    queueCounts,
    totalInSystem,
    metrics,
    doctors,
    auditTrail,
    schedulerConfig,
    runSimulationTick,
    resetSimulation,
  } = useOpdSimulation()

  const emergencyCount = queueCounts.emergency
  const priorityCount = queueCounts.priority
  const routineCount = queueCounts.routine
  const availableDocs = doctors.filter((d) => d.status === 'available').length

  const avgWait = (queue) => {
    if (!queue.length) return null
    const now = Date.now()
    return (
      queue.reduce(
        (sum, p) => sum + (now - new Date(p.waitingStartTime ?? p.arrivalTime).getTime()) / 60_000,
        0,
      ) / queue.length
    )
  }

  return (
    <PageContainer
      title="OPD Control Dashboard"
      subtitle="Live command center for monitoring current patient movement, queue pressure, clinician readiness, and real-time simulation actions."
      illustration={dashboardImg}
      right={
        <>
          <SmallButton onClick={() => navigate('/analytics')}>Export report</SmallButton>
          <SmallButton highlight onClick={runSimulationTick}>Run simulation tick</SmallButton>
          <SmallButton onClick={resetSimulation}>Reset OPD</SmallButton>
        </>
      }
    >
      <div className="mb-6 rounded-2xl border border-mist-100 bg-white/60 px-5 py-4 shadow-panel-sm backdrop-blur-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <StatusChip intent="info" leading>
              Live control view
            </StatusChip>
            <StatusChip intent="neutral">OPD • General Medicine</StatusChip>
            <StatusChip intent="neutral">Queue escalation logic active</StatusChip>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusChip intent="neutral">Simulation environment</StatusChip>
            <StatusChip intent="neutral">Event stream active</StatusChip>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="grid gap-4 lg:col-span-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={Users}
              label="Patients currently in system"
              value={totalInSystem}
              hint="Waiting + in consultation"
              intent="neutral"
            />
            <StatCard
              icon={AlarmClock}
              label="Escalation watch"
              value={`${schedulerConfig.agingThresholdMinutes}m`}
              hint="Routine wait promotion threshold"
              intent="info"
            />
            <StatCard
              icon={Activity}
              label="Simulation activity"
              value={`${metrics.throughputPerHour.toFixed(2)}/hr`}
              hint="Current service pace"
              intent="neutral"
            />
            <StatCard
              icon={Stethoscope}
              label="Doctors ready now"
              value={availableDocs}
              hint="Available for next dispatch"
              intent="success"
            />
          </div>

          <Panel
            title="Queue Snapshot"
            subtitle="Current patient load across urgency levels with quick triage visibility."
            action={
              <div className="flex items-center gap-2">
                <StatusChip intent="warning" leading>
                  Escalations: {queues.priorityQueue.filter((p) => p.agingPromoted).length}
                </StatusChip>
                <button
                  type="button"
                  onClick={() => navigate('/queues')}
                  className="inline-flex items-center gap-2 rounded-xl bg-medical-teal px-4 py-2 text-sm font-medium text-white shadow-panel-sm transition-all hover:bg-teal-700"
                >
                  Open Active Queues <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            }
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <QueueStatusCard
                title="Emergency"
                subtitle="Immediate response"
                count={emergencyCount}
                avgWaitMins={avgWait(queues.emergencyQueue)}
                accent="emergency"
              />
              <QueueStatusCard
                title="Priority"
                subtitle="Time-sensitive cases"
                count={priorityCount}
                avgWaitMins={avgWait(queues.priorityQueue)}
                accent="warning"
              />
              <QueueStatusCard
                title="Routine"
                subtitle="Standard OPD flow"
                count={routineCount}
                avgWaitMins={avgWait(queues.routineQueue)}
                accent="teal"
              />
            </div>
          </Panel>

          <Panel
            title="Live Scheduling Snapshot"
            subtitle="Quick operational explanation of how patients are being routed right now."
          >
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-medical-teal/20 bg-teal-50/40 p-6 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-ink">Routing Logic</p>
                  <StatusChip intent="neutral">MLFQ active</StatusChip>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate">
                  The scheduler always checks the highest-priority non-empty queue first and
                  promotes long-waiting routine patients when fairness rules are triggered.
                </p>
                <div className="mt-3 grid gap-2 text-xs text-slate">
                  {[
                    ['Routine consult slice', `${schedulerConfig.defaultConsultSlice} min`],
                    ['Escalation threshold', `${schedulerConfig.agingThresholdMinutes} min`],
                    ['Dispatch style', 'Urgency-first scheduling'],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between rounded-xl border border-mist-50 bg-mist-50/50 px-4 py-2.5 transition-colors hover:bg-mist-50"
                    >
                      <span>{k}</span>
                      <span className="font-semibold text-ink">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-medical-teal/20 bg-teal-50/40 p-6 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-ink">Current System Health</p>
                  <StatusChip intent="info">Live status</StatusChip>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate">
                  This section gives a quick real-time operational view of queue movement and
                  scheduling responsiveness during the active simulation run.
                </p>
                <div className="mt-3 grid gap-2 text-xs text-slate">
                  {[
                    'Average queue wait',
                    'Average completion time',
                    'First response speed',
                    'Clinician readiness',
                  ].map((m) => (
                    <div
                      key={m}
                      className="flex items-center justify-between rounded-xl border border-mist-50 bg-mist-50/50 px-4 py-2.5 transition-colors hover:bg-mist-50"
                    >
                      <span>{m}</span>
                      <span className="font-semibold text-ink">
                        {m === 'Average queue wait'
                          ? formatMinutes(metrics.meanWaitingTimeMins)
                          : m === 'Average completion time'
                            ? formatMinutes(metrics.meanTurnaroundTimeMins)
                            : m === 'First response speed'
                              ? formatMinutes(metrics.meanResponseTimeMins)
                              : `${metrics.doctorUtilizationPercent.toFixed(0)}%`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Panel>
        </div>

        <div className="grid gap-4 lg:col-span-4">
          <Panel
            title="Doctor Availability Monitor"
            subtitle="Current consultation coverage across the simulated OPD roster."
            action={
              <StatusChip intent={availableDocs > 0 ? 'success' : 'warning'} leading>
                Available: {availableDocs}
              </StatusChip>
            }
          >
            <div className="grid gap-3">
              {doctors.map((d) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between rounded-2xl border border-medical-teal/20 bg-teal-50/30 p-4 shadow-sm transition-shadow hover:shadow-card-hover"
                >
                  <div>
                    <p className="text-sm font-semibold text-ink">{d.name}</p>
                    <p className="text-xs text-slate">{d.specialty}</p>
                  </div>
                  <StatusChip
                    intent={
                      d.status === 'available'
                        ? 'success'
                        : d.status === 'in_consult'
                          ? 'info'
                          : 'warning'
                    }
                  >
                    {d.status.replace('_', ' ')}
                  </StatusChip>
                </div>
              ))}
            </div>
          </Panel>

          <Panel
            title="Simulation Activity Log"
            subtitle="Latest queue promotions, dispatches, consultation starts, and completions."
            action={
              <StatusChip intent="neutral">
                <span className="inline-flex items-center gap-1.5">
                  <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                  Read-only event stream
                </span>
              </StatusChip>
            }
          >
            <div className="space-y-3">
              {auditTrail.slice(0, 8).map((a) => (
                <div key={a.id} className="rounded-2xl border border-medical-teal/10 bg-white/60 p-4 shadow-sm transition-shadow hover:shadow-panel-sm">
                  <div className="flex items-center gap-2">
                    <CircleCheck className="h-4 w-4 text-medical-teal" aria-hidden="true" />
                    <p className="text-sm font-medium text-ink">{a.message}</p>
                  </div>
                  <p className="mt-1 text-xs text-slate">{new Date(a.timestamp).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </PageContainer>
  )
}