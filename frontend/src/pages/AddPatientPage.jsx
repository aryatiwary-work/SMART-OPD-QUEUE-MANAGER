import { useState } from 'react'
import { Save } from 'lucide-react'
import PageContainer from '../components/common/PageContainer.jsx'
import Panel from '../components/common/Panel.jsx'
import StatusChip from '../components/common/StatusChip.jsx'
import { useOpdSimulation } from '../context/OpdSimulationContext.jsx'
import intakeImg from '../assets/illustrations/intake.png'

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink">{label}</span>
      {hint && <span className="mt-1 block text-xs text-slate">{hint}</span>}
      <div className="mt-2">{children}</div>
    </label>
  )
}

function Input(props) {
  return (
    <input
      {...props}
      className={[
        'w-full rounded-xl border border-mist-100 bg-canvas px-4 py-3 text-sm text-ink shadow-sm outline-none transition-all',
        'focus:border-medical-teal/30 focus:bg-white focus:ring-4 focus:ring-medical-teal/5 placeholder:text-slate/50',
        props.className ?? '',
      ].join(' ')}
    />
  )
}

function Select(props) {
  return (
    <select
      {...props}
      className={[
        'w-full rounded-xl border border-mist-100 bg-canvas px-4 py-3 text-sm text-ink shadow-sm outline-none transition-all',
        'focus:border-medical-teal/30 focus:bg-white focus:ring-4 focus:ring-medical-teal/5',
        props.className ?? '',
      ].join(' ')}
    />
  )
}

function Textarea(props) {
  return (
    <textarea
      {...props}
      className={[
        'min-h-[120px] w-full resize-y rounded-xl border border-mist-100 bg-canvas px-4 py-3 text-sm text-ink shadow-sm outline-none transition-all',
        'focus:border-medical-teal/30 focus:bg-white focus:ring-4 focus:ring-medical-teal/5 placeholder:text-slate/50',
        props.className ?? '',
      ].join(' ')}
    />
  )
}

function getCurrentLocalDateTime() {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  const local = new Date(now.getTime() - offset * 60 * 1000)
  return local.toISOString().slice(0, 16)
}

export default function AddPatientPage() {
  const { registerPatient } = useOpdSimulation()
  const [form, setForm] = useState({
    name: '',
    age: '',
    chiefComplaint: '',
    urgencyLevel: 'routine',
    estimatedConsultTime: '',
    arrivalTime: '',
    triageNotes: '',
  })
  const [feedback, setFeedback] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function resetForm() {
    setForm({
      name: '',
      age: '',
      chiefComplaint: '',
      urgencyLevel: 'routine',
      estimatedConsultTime: '',
      arrivalTime: '',
      triageNotes: '',
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting) return
    setSubmitting(true)
    setFeedback(null)

    try {
      const payload = {
        ...form,
        arrivalTime: form.arrivalTime || getCurrentLocalDateTime(),
        estimatedConsultTime: form.estimatedConsultTime || 12,
      }

      const result = await registerPatient(payload)

      if (!result.ok) {
        setFeedback({ type: 'error', message: result.error })
        return
      }

      setFeedback({
        type: 'success',
        message: `${result.patient.patientId} registered in ${result.patient.urgencyLevel} queue.`,
      })

      resetForm()
    } catch (err) {
      console.error('Registration failed', err)
      setFeedback({
        type: 'error',
        message: 'Something went wrong while registering the patient.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageContainer
      title="OPD Intake"
      subtitle="Reception workflow: intake registration, triage notes capture, and queue placement (simulation mode)."
      illustration={intakeImg}
      right={
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-medical-teal px-5 py-2.5 text-sm font-medium text-white shadow-panel-sm transition-all hover:bg-teal-700"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          Save registration
        </button>
      }
    >
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-3xl bg-gradient-to-br from-medical-teal to-teal-600 p-1 shadow-2xl shadow-medical-teal/30">
            <div className="rounded-[22px] bg-white/95 backdrop-blur-xl">
              <Panel
                title={<span className="text-xl font-bold bg-gradient-to-r from-medical-teal to-teal-500 bg-clip-text text-transparent">Reception Registration</span>}
                subtitle={<span className="text-slate-600 font-medium">Capture demographics, chief complaint, and triage notes for downstream queueing and audit.</span>}
                action={<StatusChip intent="info"><span className="font-bold tracking-wide">Intake registration</span></StatusChip>}
                className="!border-none !bg-transparent !shadow-none"
                headerClassName="!border-none !bg-transparent"
              >
                <form className="grid gap-6 sm:grid-cols-2 p-2" onSubmit={handleSubmit}>
              <Field label="Patient name">
                <Input
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="e.g., Aisha Khan"
                />
              </Field>

              <Field label="Age">
                <Input
                  type="number"
                  min="0"
                  value={form.age}
                  onChange={(e) => updateField('age', e.target.value)}
                  placeholder="e.g., 34"
                />
              </Field>

              <Field label="Chief complaint" hint="Short, patient-reported (used for triage summary).">
                <Input
                  value={form.chiefComplaint}
                  onChange={(e) => updateField('chiefComplaint', e.target.value)}
                  placeholder="e.g., chest discomfort, dizziness"
                />
              </Field>

              <Field label="Urgency level">
                <Select
                  value={form.urgencyLevel}
                  onChange={(e) => updateField('urgencyLevel', e.target.value)}
                >
                  <option value="emergency">Emergency</option>
                  <option value="priority">Priority</option>
                  <option value="routine">Routine</option>
                </Select>
              </Field>

              <Field label="Estimated consultation time (mins)">
                <Input
                  type="number"
                  min="1"
                  value={form.estimatedConsultTime}
                  onChange={(e) => updateField('estimatedConsultTime', e.target.value)}
                  placeholder="e.g., 12"
                />
              </Field>

              <Field label="Arrival time" hint="Defaults to current local time at runtime; editable for simulation.">
                <Input
                  type="datetime-local"
                  value={form.arrivalTime}
                  onChange={(e) => updateField('arrivalTime', e.target.value)}
                />
              </Field>

              <Field label="Triage notes" hint="Observations, vitals summary, red flags, special instructions.">
                <Textarea
                  value={form.triageNotes}
                  onChange={(e) => updateField('triageNotes', e.target.value)}
                  placeholder="e.g., immediate ECG recommended"
                  className="sm:col-span-2"
                />
              </Field>

              {feedback ? (
                <div className="sm:col-span-2">
                  <StatusChip intent={feedback.type === 'success' ? 'success' : 'danger'}>
                    {feedback.message}
                  </StatusChip>
                </div>
              ) : null}

              <div className="sm:col-span-2 flex flex-col gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={submitting}
                  className="rounded-xl border border-mist-100 bg-white px-5 py-2.5 text-sm font-medium text-slate transition-colors hover:bg-mist-50 hover:text-ink disabled:opacity-50"
                >
                  Reset
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-medical-teal px-6 py-2.5 text-sm font-medium text-white shadow-panel-sm transition-all hover:bg-teal-700 disabled:opacity-50"
                >
                  {submitting ? 'Registering...' : 'Register & enqueue'}
                </button>
              </div>
            </form>
          </Panel>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <Panel
            title="Intake → Scheduling Map"
            subtitle="How intake inputs map into the OS-style scheduling model."
            action={<StatusChip intent="info">Academic mapping</StatusChip>}
          >
            <div className="space-y-2 text-sm">
              {[
                ['Arrival time', 'process arrival timestamp'],
                ['Urgency level', 'queue class / priority tier'],
                ['Est. consult time', 'CPU burst estimate'],
                ['Triage notes', 'context for constraints'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between rounded-xl border border-mist-50 bg-mist-50/50 px-4 py-3 transition-colors hover:bg-mist-50"
                >
                  <span className="font-medium text-ink">{k}</span>
                  <span className="text-xs text-slate">{v}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-mist-100 bg-mist-50/50 p-4 text-xs leading-relaxed text-slate">
              <span className="font-semibold text-ink">Note:</span> Data persistence is disabled in simulation mode. Demo data only.
            </div>
          </Panel>
        </div>
      </div>
    </PageContainer>
  )
}