const MINUTE_MS = 60_000

export function toIso(value) {
  if (!value) return new Date().toISOString()
  const d = value instanceof Date ? value : new Date(value)
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString()
}

export function urgencyKeyFromLabel(value) {
  const key = String(value ?? 'routine').trim().toLowerCase()
  if (key.startsWith('emer')) return 'emergency'
  if (key.startsWith('prio')) return 'priority'
  return 'routine'
}

export function urgencyLabelFromKey(key) {
  if (key === 'emergency') return 'Emergency'
  if (key === 'priority') return 'Priority'
  return 'Routine'
}

export function createPatientObject(formData, sequenceNumber) {
  const urgencyKey = urgencyKeyFromLabel(formData.urgencyLevel)
  const arrivalIso = toIso(formData.arrivalTime)
  const estimatedConsultTime = Number(formData.estimatedConsultTime) || 12

  return {
    id: `internal-${Date.now()}-${sequenceNumber}`,
    patientId: `P-${1040 + sequenceNumber}`,
    name: formData.name.trim(),
    age: Number(formData.age) || 0,
    chiefComplaint: formData.chiefComplaint.trim(),
    urgencyLevel: urgencyLabelFromKey(urgencyKey),
    estimatedConsultTime,
    arrivalTime: arrivalIso,
    triageNotes: formData.triageNotes?.trim() ?? '',
    status: 'queued',
    queueLevel: urgencyKey,
    waitingStartTime: arrivalIso,
    firstDispatchTime: null,
    consultStartTime: null,
    consultEndTime: null,
    assignedDoctor: null,
    agingPromoted: false,
    completed: false,
  }
}

export function queueKeyFromUrgency(urgencyKey) {
  if (urgencyKey === 'emergency') return 'emergencyQueue'
  if (urgencyKey === 'priority') return 'priorityQueue'
  return 'routineQueue'
}

function sortByArrival(queue) {
  return [...queue].sort(
    (a, b) => new Date(a.arrivalTime).getTime() - new Date(b.arrivalTime).getTime(),
  )
}

export function runAgingPromotion(queues, agingThresholdMinutes, nowIso) {
  const nowMs = new Date(nowIso).getTime()
  const promoted = []
  const keepRoutine = []

  for (const patient of queues.routineQueue) {
    const waitingFrom = new Date(patient.waitingStartTime ?? patient.arrivalTime).getTime()
    const waitedMinutes = (nowMs - waitingFrom) / MINUTE_MS
    if (waitedMinutes >= agingThresholdMinutes) {
      promoted.push({
        ...patient,
        queueLevel: 'priority',
        urgencyLevel: 'Priority',
        agingPromoted: true,
      })
    } else {
      keepRoutine.push(patient)
    }
  }

  return {
    queues: {
      ...queues,
      routineQueue: sortByArrival(keepRoutine),
      priorityQueue: sortByArrival([...queues.priorityQueue, ...promoted]),
    },
    promoted,
  }
}

export function selectNextPatientForDispatch(queues) {
  const emergency = sortByArrival(queues.emergencyQueue)
  if (emergency.length) {
    return { patient: emergency[0], sourceQueue: 'emergencyQueue', rest: emergency.slice(1) }
  }

  const priority = sortByArrival(queues.priorityQueue)
  if (priority.length) {
    return { patient: priority[0], sourceQueue: 'priorityQueue', rest: priority.slice(1) }
  }

  const routine = sortByArrival(queues.routineQueue)
  if (routine.length) {
    return { patient: routine[0], sourceQueue: 'routineQueue', rest: routine.slice(1) }
  }

  return null
}

function average(values) {
  if (!values.length) return null
  return values.reduce((sum, n) => sum + n, 0) / values.length
}

export function computeMetricsSnapshot({
  completedPatients,
  currentConsultation,
  doctors,
  sessionStartedAt,
}) {
  const waitingTimes = completedPatients
    .filter((p) => p.consultStartTime && p.arrivalTime)
    .map(
      (p) =>
        (new Date(p.consultStartTime).getTime() - new Date(p.arrivalTime).getTime()) / MINUTE_MS,
    )

  const responseTimes = completedPatients
    .filter((p) => p.firstDispatchTime && p.arrivalTime)
    .map(
      (p) =>
        (new Date(p.firstDispatchTime).getTime() - new Date(p.arrivalTime).getTime()) / MINUTE_MS,
    )

  const turnaroundTimes = completedPatients
    .filter((p) => p.consultEndTime && p.arrivalTime)
    .map(
      (p) => (new Date(p.consultEndTime).getTime() - new Date(p.arrivalTime).getTime()) / MINUTE_MS,
    )

  const startedAt = new Date(sessionStartedAt).getTime()
  const now = Date.now()
  const sessionHours = Math.max((now - startedAt) / (60 * MINUTE_MS), 1 / 60)
  const throughputPerHour = completedPatients.length / sessionHours
  const busyDoctors = doctors.filter((d) => d.status === 'in_consult').length

  return {
    meanWaitingTimeMins: average(waitingTimes),
    meanResponseTimeMins: average(responseTimes),
    meanTurnaroundTimeMins: average(turnaroundTimes),
    throughputPerHour,
    completedCount: completedPatients.length,
    activeConsultations: currentConsultation ? 1 : 0,
    doctorUtilizationPercent: (busyDoctors / Math.max(doctors.length, 1)) * 100,
  }
}

