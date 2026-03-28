import { BarChart3, Clock3, Gauge, Timer, Users, CheckCircle2 } from 'lucide-react'
import PageContainer from '../components/common/PageContainer.jsx'
import Panel from '../components/common/Panel.jsx'
import StatusChip from '../components/common/StatusChip.jsx'
import { useOpdSimulation } from '../context/OpdSimulationContext.jsx'
import { formatMinutes } from '../utils/theme.js'
import analyticsImg from '../assets/illustrations/analytics.png'

function MetricTile({ icon: Icon, title, value, hint }) {
  return (
    <div className="rounded-2xl border border-medical-teal/20 bg-teal-50/40 p-5 shadow-sm transition-shadow hover:shadow-card-hover">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate">{title}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">{value}</p>
          {hint && <p className="mt-1 text-xs text-slate">{hint}</p>}
        </div>
        <div className="rounded-xl border border-mist-50 bg-mist-50/50 p-2.5 text-medical-teal/80 shadow-sm">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

export default function AnalyticsPage() {
  const { metrics, patients, completedPatients, queues, currentConsultation } = useOpdSimulation()

  const totalPatients = patients.length
  const completedCount = completedPatients.length
  const waitingCount =
    queues.emergencyQueue.length + queues.priorityQueue.length + queues.routineQueue.length

  const activeConsultCount = currentConsultation ? 1 : 0

  const emergencyCount = queues.emergencyQueue.length
  const priorityCount = queues.priorityQueue.length
  const routineCount = queues.routineQueue.length

  return (
    <PageContainer
      title="Operations Reporting"
      subtitle="Performance reporting console for OPD flow: waiting time, turnaround time, response time, utilization, and throughput."
      illustration={analyticsImg}
    >
      <div className="grid gap-4">
        {/* Top Summary */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricTile
            icon={Users}
            title="Total patients"
            value={totalPatients}
            hint="All patients recorded in system"
          />
          <MetricTile
            icon={CheckCircle2}
            title="Completed consults"
            value={completedCount}
            hint="Patients fully served"
          />
          <MetricTile
            icon={Gauge}
            title="Waiting patients"
            value={waitingCount}
            hint="Currently still in queues"
          />
          <MetricTile
            icon={BarChart3}
            title="Active consults"
            value={activeConsultCount}
            hint="Currently in consultation"
          />
        </div>

        {/* Core Scheduling Metrics */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricTile
            icon={Clock3}
            title="Mean waiting time (WT)"
            value={formatMinutes(metrics.meanWaitingTimeMins)}
            hint="Avg time from arrival → first service"
          />
          <MetricTile
            icon={Timer}
            title="Mean turnaround (TAT)"
            value={formatMinutes(metrics.meanTurnaroundTimeMins)}
            hint="Arrival → completion"
          />
          <MetricTile
            icon={Gauge}
            title="Response time (RT)"
            value={formatMinutes(metrics.meanResponseTimeMins)}
            hint="Arrival → first dispatch"
          />
          <MetricTile
            icon={BarChart3}
            title="Throughput"
            value={`${metrics.throughputPerHour.toFixed(2)}/hr`}
            hint="Patients per hour"
          />
        </div>

        {/* Queue Mix Snapshot */}
        <Panel
          title="Queue Distribution Snapshot"
          subtitle="Current waiting-room distribution by urgency tier."
          action={<StatusChip intent="info">Live queue view</StatusChip>}
        >
          <div className="grid gap-3 md:grid-cols-3">
            {[
              ['Emergency Queue', emergencyCount],
              ['Priority Queue', priorityCount],
              ['Routine Queue', routineCount],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-medical-teal/20 bg-teal-50/40 p-5 shadow-sm"
              >
                <p className="text-sm font-semibold text-ink">{label}</p>
                <p className="mt-2 text-3xl font-semibold text-ink">{value}</p>
                <p className="mt-1 text-xs text-slate">Current waiting patients</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </PageContainer>
  )
}