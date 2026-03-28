import { addPatient, getPatients, resetPatients } from '../utils/patientStore.js'

function urgencyToQueue(urgencyLevel = 'Routine') {
  const val = urgencyLevel.toLowerCase()
  if (val === 'emergency') return 'emergency'
  if (val === 'priority') return 'priority'
  return 'routine'
}

function getQueueRank(queueLevel = 'routine') {
  if (queueLevel === 'emergency') return 1
  if (queueLevel === 'priority') return 2
  return 3
}

function getNextPatientFromQueue(patients) {
  const queuedPatients = patients.filter(
    (p) => p.status === 'queued' && !p.completed
  )

  if (!queuedPatients.length) return null

  queuedPatients.sort((a, b) => {
    const rankDiff = getQueueRank(a.queueLevel) - getQueueRank(b.queueLevel)
    if (rankDiff !== 0) return rankDiff

    return new Date(a.arrivalTime).getTime() - new Date(b.arrivalTime).getTime()
  })

  return queuedPatients[0]
}

function getCurrentConsultation(patients) {
  return patients.find(
    (p) => p.status === 'in_consult' || p.status === 'paused'
  )
}

function updatePatientInStore(updatedPatient) {
  const patients = getPatients()
  const index = patients.findIndex((p) => p.id === updatedPatient.id)

  if (index === -1) return false

  patients[index] = updatedPatient
  return true
}

/**
 * Safely converts frontend datetime-local or any valid date input
 * into a proper ISO string for backend storage.
 */
function normalizeToIso(dateValue) {
  if (!dateValue) return new Date().toISOString()

  const parsed = new Date(dateValue)

  if (Number.isNaN(parsed.getTime())) {
    return new Date().toISOString()
  }

  return parsed.toISOString()
}

export function getAllPatients(req, res) {
  const patients = getPatients()

  res.json({
    success: true,
    count: patients.length,
    patients,
    currentConsultation: getCurrentConsultation(patients) || null,
  })
}

export function createPatient(req, res) {
  const {
    name,
    age,
    chiefComplaint,
    urgencyLevel,
    estimatedConsultTime,
    triageNotes,
    arrivalTime,
  } = req.body

  if (!name || !age || !chiefComplaint) {
    return res.status(400).json({
      success: false,
      message: 'Name, age, and chief complaint are required.',
    })
  }

  const patientNumber = 1040 + getPatients().length + 1

  // Normalize arrival time properly for backend consistency
  const normalizedArrivalTime = normalizeToIso(arrivalTime)

  const patient = {
    id: `patient-${Date.now()}`,
    patientId: `P-${patientNumber}`,
    name,
    age: Number(age),
    chiefComplaint,
    urgencyLevel: urgencyLevel || 'Routine',
    estimatedConsultTime: Number(estimatedConsultTime || 12),
    arrivalTime: normalizedArrivalTime,
    triageNotes: triageNotes || '',
    status: 'queued',
    queueLevel: urgencyToQueue(urgencyLevel || 'Routine'),
    waitingStartTime: normalizedArrivalTime,
    firstDispatchTime: null,
    consultStartTime: null,
    consultEndTime: null,
    assignedDoctor: null,
    agingPromoted: false,
    completed: false,
  }

  addPatient(patient)

  return res.status(201).json({
    success: true,
    message: 'Patient registered successfully.',
    patient,
  })
}

export function dispatchNextPatient(req, res) {
  const { doctorName } = req.body

  if (!doctorName) {
    return res.status(400).json({
      success: false,
      message: 'Doctor name is required for dispatch.',
    })
  }

  const patients = getPatients()

  const activeConsult = getCurrentConsultation(patients)
  if (activeConsult && activeConsult.status === 'in_consult') {
    return res.status(400).json({
      success: false,
      message: 'A consultation is already in progress.',
    })
  }

  const nextPatient = getNextPatientFromQueue(patients)

  if (!nextPatient) {
    return res.status(404).json({
      success: false,
      message: 'No patients available in queue.',
    })
  }

  const nowIso = new Date().toISOString()

  const updatedPatient = {
    ...nextPatient,
    status: 'in_consult',
    assignedDoctor: doctorName,
    firstDispatchTime: nextPatient.firstDispatchTime || nowIso,
    consultStartTime: nextPatient.consultStartTime || nowIso,
  }

  updatePatientInStore(updatedPatient)

  return res.json({
    success: true,
    message: `${updatedPatient.patientId} dispatched successfully.`,
    patient: updatedPatient,
  })
}

export function pauseCurrentConsultation(req, res) {
  const patients = getPatients()
  const currentPatient = patients.find((p) => p.status === 'in_consult')

  if (!currentPatient) {
    return res.status(404).json({
      success: false,
      message: 'No active consultation to pause.',
    })
  }

  const updatedPatient = {
    ...currentPatient,
    status: 'paused',
  }

  updatePatientInStore(updatedPatient)

  return res.json({
    success: true,
    message: `${updatedPatient.patientId} consultation paused.`,
    patient: updatedPatient,
  })
}

export function resumeCurrentConsultation(req, res) {
  const patients = getPatients()
  const pausedPatient = patients.find((p) => p.status === 'paused')

  if (!pausedPatient) {
    return res.status(404).json({
      success: false,
      message: 'No paused consultation to resume.',
    })
  }

  const updatedPatient = {
    ...pausedPatient,
    status: 'in_consult',
  }

  updatePatientInStore(updatedPatient)

  return res.json({
    success: true,
    message: `${updatedPatient.patientId} consultation resumed.`,
    patient: updatedPatient,
  })
}

export function completeCurrentConsultation(req, res) {
  const patients = getPatients()
  const currentPatient = patients.find(
    (p) => p.status === 'in_consult' || p.status === 'paused'
  )

  if (!currentPatient) {
    return res.status(404).json({
      success: false,
      message: 'No consultation available to complete.',
    })
  }

  const nowIso = new Date().toISOString()

  const updatedPatient = {
    ...currentPatient,
    status: 'completed',
    completed: true,
    consultEndTime: nowIso,
  }

  updatePatientInStore(updatedPatient)

  return res.json({
    success: true,
    message: `${updatedPatient.patientId} consultation completed.`,
    patient: updatedPatient,
  })
}

export function runAgingTick(req, res) {
  const patients = getPatients()
  const now = Date.now()

  // Keep 20 for final demo / viva
  const AGING_THRESHOLD_MINUTES = 20

  const promotedPatients = []

  patients.forEach((patient, index) => {
    if (
      patient.status === 'queued' &&
      patient.queueLevel === 'routine' &&
      !patient.completed
    ) {
      const waitingSince = new Date(
        patient.waitingStartTime || patient.arrivalTime
      ).getTime()

      // Skip invalid dates safely
      if (Number.isNaN(waitingSince)) return

      const waitingMinutes = (now - waitingSince) / 60_000

      if (waitingMinutes >= AGING_THRESHOLD_MINUTES) {
        patients[index] = {
          ...patient,
          queueLevel: 'priority',
          urgencyLevel: 'Priority',
          agingPromoted: true,
        }

        promotedPatients.push(patients[index])
      }
    }
  })

  return res.json({
    success: true,
    message: promotedPatients.length
      ? `${promotedPatients.length} patient(s) promoted by aging.`
      : 'No aging promotions triggered.',
    promotedCount: promotedPatients.length,
    promotedPatients,
    patients,
  })
}

export function clearPatients(req, res) {
  resetPatients()
  res.json({
    success: true,
    message: 'All patients cleared.',
    patients: [],
  })
}