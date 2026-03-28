import { createContext, useContext, useMemo, useState, useEffect } from 'react'
import { dummyDoctors, dummyPatients } from '../data/dummyPatients.js'
import {
  computeMetricsSnapshot,
  urgencyKeyFromLabel,
} from '../utils/simulation.js'

const API_BASE = 'http://127.0.0.1:5001/api/patients'

const OpdSimulationContext = createContext(null)

const DEFAULT_SCHEDULER_CONFIG = {
  agingThresholdMinutes: 20,
  defaultConsultSlice: 12,
  policyName: 'MLFQ-inspired OPD scheduling',
}

function buildSeedPatient(raw, idx) {
  const urgencyKey = urgencyKeyFromLabel(raw.urgency ?? raw.urgencyLevel)
  const arrival = raw.arrivalTime
  return {
    id: `seed-${idx + 1}`,
    patientId: raw.id ?? `P-${1040 + idx + 1}`,
    name: raw.name,
    age: raw.age,
    chiefComplaint: raw.symptoms ?? raw.chiefComplaint ?? '',
    urgencyLevel:
      urgencyKey === 'emergency'
        ? 'Emergency'
        : urgencyKey === 'priority'
        ? 'Priority'
        : 'Routine',
    estimatedConsultTime: raw.estConsultMins ?? raw.estimatedConsultTime ?? 12,
    arrivalTime: arrival,
    triageNotes: raw.notes ?? raw.triageNotes ?? '',
    status: 'queued',
    queueLevel: urgencyKey,
    waitingStartTime: arrival,
    firstDispatchTime: null,
    consultStartTime: null,
    consultEndTime: null,
    assignedDoctor: null,
    agingPromoted: false,
    completed: false,
  }
}

function createAuditEntry(message) {
  return {
    id: `A-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    message,
  }
}

function sortByArrivalTime(patients = []) {
  return [...patients].sort((a, b) => {
    const aTime = new Date(a.arrivalTime).getTime()
    const bTime = new Date(b.arrivalTime).getTime()

    if (Number.isNaN(aTime) && Number.isNaN(bTime)) return 0
    if (Number.isNaN(aTime)) return 1
    if (Number.isNaN(bTime)) return -1

    return aTime - bTime
  })
}

function buildQueuesFromPatients(allPatients) {
  return {
    emergencyQueue: sortByArrivalTime(
      allPatients.filter((p) => p.queueLevel === 'emergency' && p.status === 'queued')
    ),
    priorityQueue: sortByArrivalTime(
      allPatients.filter((p) => p.queueLevel === 'priority' && p.status === 'queued')
    ),
    routineQueue: sortByArrivalTime(
      allPatients.filter((p) => p.queueLevel === 'routine' && p.status === 'queued')
    ),
  }
}

export function OpdSimulationProvider({ children }) {
  const seedPatients = useMemo(() => dummyPatients.map(buildSeedPatient), [])
  const [patients, setPatients] = useState(seedPatients)
  const [queues, setQueues] = useState({
    emergencyQueue: sortByArrivalTime(seedPatients.filter((p) => p.queueLevel === 'emergency')),
    priorityQueue: sortByArrivalTime(seedPatients.filter((p) => p.queueLevel === 'priority')),
    routineQueue: sortByArrivalTime(seedPatients.filter((p) => p.queueLevel === 'routine')),
  })
  const [currentConsultation, setCurrentConsultation] = useState(null)
  const [completedPatients, setCompletedPatients] = useState([])
  const [auditTrail, setAuditTrail] = useState([
    createAuditEntry('Simulation started with seeded OPD queue data.'),
  ])
  const [schedulerConfig] = useState(DEFAULT_SCHEDULER_CONFIG)
  const [doctors, setDoctors] = useState(
    dummyDoctors.map((d) => ({
      ...d,
      status: d.status === 'in_consult' ? 'available' : d.status,
      completedConsults: 0,
      busyMinutes: 0,
    })),
  )
  const [sequenceNumber, setSequenceNumber] = useState(seedPatients.length + 1)
  const [sessionStartedAt] = useState(new Date().toISOString())

  async function syncPatientsFromBackend() {
    try {
      const res = await fetch(API_BASE)
      const data = await res.json()

      if (data.success) {
        const allPatients = data.patients || []
        const activeConsult =
          allPatients.find((p) => p.status === 'in_consult' || p.status === 'paused') || null
        const completed = allPatients.filter((p) => p.completed)

        setPatients(allPatients)
        setQueues(buildQueuesFromPatients(allPatients))
        setCurrentConsultation(activeConsult)
        setCompletedPatients(completed)
        setSequenceNumber(allPatients.length + 1)
      }
    } catch (err) {
      console.error('Failed to load patients from backend', err)
    }
  }

  useEffect(() => {
    syncPatientsFromBackend()
  }, [])

  const metrics = useMemo(
    () =>
      computeMetricsSnapshot({
        completedPatients,
        currentConsultation,
        doctors,
        sessionStartedAt,
      }),
    [completedPatients, currentConsultation, doctors, sessionStartedAt],
  )

  const queueCounts = useMemo(
    () => ({
      emergency: queues.emergencyQueue.length,
      priority: queues.priorityQueue.length,
      routine: queues.routineQueue.length,
      total: queues.emergencyQueue.length + queues.priorityQueue.length + queues.routineQueue.length,
    }),
    [queues],
  )

  const totalInSystem = queueCounts.total + (currentConsultation ? 1 : 0)

  const nextUpPatient =
    queues.emergencyQueue[0] ?? queues.priorityQueue[0] ?? queues.routineQueue[0] ?? null

  function appendAudit(message) {
    setAuditTrail((prev) => [createAuditEntry(message), ...prev].slice(0, 120))
  }

  async function registerPatient(formData) {
    if (!formData.name?.trim() || !formData.age || !formData.chiefComplaint?.trim()) {
      return { ok: false, error: 'Please fill patient name, age, and chief complaint.' }
    }

    try {
      const payload = {
        name: formData.name.trim(),
        age: Number(formData.age),
        chiefComplaint: formData.chiefComplaint.trim(),
        urgencyLevel:
          formData.urgencyLevel === 'emergency'
            ? 'Emergency'
            : formData.urgencyLevel === 'priority'
            ? 'Priority'
            : 'Routine',
        estimatedConsultTime: Number(formData.estimatedConsultTime || 12),
        arrivalTime: formData.arrivalTime,
        triageNotes: formData.triageNotes?.trim() || '',
      }

      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!data.success) {
        return { ok: false, error: data.message || 'Failed to register patient.' }
      }

      await syncPatientsFromBackend()

      appendAudit(
        `${data.patient.patientId} registered at OPD intake and added to ${data.patient.urgencyLevel} queue.`,
      )

      return { ok: true, patient: data.patient }
    } catch (err) {
      console.error('Backend save failed', err)
      return { ok: false, error: 'Backend error while registering patient.' }
    }
  }

  async function runSimulationTick() {
    try {
      const res = await fetch(`${API_BASE}/tick`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })

      const data = await res.json()

      if (!data.success) {
        appendAudit('Simulation tick failed.')
        return { promotedCount: 0 }
      }

      await syncPatientsFromBackend()

      if (!data.promotedCount) {
        appendAudit('Simulation tick completed: no aging promotions triggered.')
        return { promotedCount: 0 }
      }

      appendAudit(
        `Simulation tick promoted ${data.promotedCount} routine patient(s) to Priority due to aging threshold.`,
      )

      return { promotedCount: data.promotedCount }
    } catch (err) {
      console.error('Aging tick failed', err)
      appendAudit('Simulation tick failed due to backend error.')
      return { promotedCount: 0 }
    }
  }

  async function startOrResumeConsultation() {
    if (currentConsultation?.status === 'paused') {
      try {
        const res = await fetch(`${API_BASE}/resume`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        })
        const data = await res.json()

        if (!data.success) {
          return { ok: false, error: data.message || 'Failed to resume consultation.' }
        }

        await syncPatientsFromBackend()
        appendAudit(
          `Consultation resumed for ${data.patient.patientId} with ${data.patient.assignedDoctor}.`,
        )
        return { ok: true, resumed: true }
      } catch (err) {
        console.error('Resume failed', err)
        return { ok: false, error: 'Backend error while resuming consultation.' }
      }
    }

    if (currentConsultation?.status === 'in_consult') {
      return { ok: false, error: 'A consultation is already in progress.' }
    }

    const availableDoctor = doctors.find((d) => d.status === 'available')
    if (!availableDoctor) {
      return { ok: false, error: 'No available clinician at the moment.' }
    }

    try {
      const res = await fetch(`${API_BASE}/dispatch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doctorName: availableDoctor.name }),
      })

      const data = await res.json()

      if (!data.success) {
        return { ok: false, error: data.message || 'Failed to dispatch patient.' }
      }

      setDoctors((prev) =>
        prev.map((d) =>
          d.id === availableDoctor.id ? { ...d, status: 'in_consult' } : d
        ),
      )

      await syncPatientsFromBackend()

      appendAudit(
        `${data.patient.patientId} dispatched from ${data.patient.queueLevel} queue to ${availableDoctor.name}.`,
      )

      return { ok: true, resumed: false, patient: data.patient }
    } catch (err) {
      console.error('Dispatch failed', err)
      return { ok: false, error: 'Backend error while dispatching patient.' }
    }
  }

  async function pauseConsultation() {
    if (!currentConsultation || currentConsultation.status === 'paused') {
      return { ok: false, error: 'No active consultation to pause.' }
    }

    try {
      const res = await fetch(`${API_BASE}/pause`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })

      const data = await res.json()

      if (!data.success) {
        return { ok: false, error: data.message || 'Failed to pause consultation.' }
      }

      await syncPatientsFromBackend()
      appendAudit(`Consultation paused for ${data.patient.patientId}.`)
      return { ok: true }
    } catch (err) {
      console.error('Pause failed', err)
      return { ok: false, error: 'Backend error while pausing consultation.' }
    }
  }

  async function completeConsultation() {
    if (!currentConsultation) return { ok: false, error: 'No active consultation.' }

    try {
      const res = await fetch(`${API_BASE}/complete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })

      const data = await res.json()

      if (!data.success) {
        return { ok: false, error: data.message || 'Failed to complete consultation.' }
      }

      setDoctors((prev) =>
        prev.map((d) =>
          d.name === data.patient.assignedDoctor
            ? {
                ...d,
                status: 'available',
                completedConsults: d.completedConsults + 1,
                busyMinutes:
                  d.busyMinutes +
                  Math.max(
                    (new Date(data.patient.consultEndTime).getTime() -
                      new Date(data.patient.consultStartTime).getTime()) /
                      60_000,
                    0,
                  ),
              }
            : d,
        ),
      )

      await syncPatientsFromBackend()

      appendAudit(
        `${data.patient.patientId} consultation completed by ${data.patient.assignedDoctor}.`,
      )

      return { ok: true, patient: data.patient }
    } catch (err) {
      console.error('Complete failed', err)
      return { ok: false, error: 'Backend error while completing consultation.' }
    }
  }

  async function resetSimulation() {
    try {
      await fetch(`${API_BASE}/reset`, { method: 'POST' })
      setPatients([])
      setQueues({
        emergencyQueue: [],
        priorityQueue: [],
        routineQueue: [],
      })
      setCurrentConsultation(null)
      setCompletedPatients([])
      setAuditTrail([createAuditEntry('Simulation reset. Fresh OPD session started.')])
      setDoctors((prev) =>
        prev.map((d) => ({
          ...d,
          status: 'available',
          completedConsults: 0,
          busyMinutes: 0,
        })),
      )
      setSequenceNumber(1)
    } catch (err) {
      console.error('Backend reset failed', err)
    }
  }

  const value = {
    patients,
    queues,
    currentConsultation,
    completedPatients,
    auditTrail,
    metrics,
    schedulerConfig,
    doctors,
    queueCounts,
    totalInSystem,
    nextUpPatient,
    registerPatient,
    runSimulationTick,
    startOrResumeConsultation,
    pauseConsultation,
    completeConsultation,
    resetSimulation,
  }

  return <OpdSimulationContext.Provider value={value}>{children}</OpdSimulationContext.Provider>
}

export function useOpdSimulation() {
  const ctx = useContext(OpdSimulationContext)
  if (!ctx) {
    throw new Error('useOpdSimulation must be used inside OpdSimulationProvider')
  }
  return ctx
}