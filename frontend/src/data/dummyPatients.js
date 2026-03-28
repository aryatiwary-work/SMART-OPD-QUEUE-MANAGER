const now = Date.now()

export const dummyPatients = []

export const dummyQueues = {
  emergency: dummyPatients.filter((p) => p.urgency === 'emergency'),
  priority: dummyPatients.filter((p) => p.urgency === 'priority'),
  routine: dummyPatients.filter((p) => p.urgency === 'routine'),
}

export const dummyRecentActivity = [
  {
    id: 'A-901',
    timestamp: new Date(now - 8 * 60_000).toISOString(),
    message: 'Doctor 2 completed consult for P-1039 (Routine).',
  },
  {
    id: 'A-902',
    timestamp: new Date(now - 14 * 60_000).toISOString(),
    message: 'P-1042 entered Emergency queue (triage: critical).',
  },
  {
    id: 'A-903',
    timestamp: new Date(now - 26 * 60_000).toISOString(),
    message: 'Priority queue promoted 1 patient due to aging threshold.',
  },
]

export const dummyDoctors = [
  { id: 'D-01', name: 'Dr. S. Iyer', specialty: 'General Medicine', status: 'available' },
  { id: 'D-02', name: 'Dr. R. Kapoor', specialty: 'Internal Medicine', status: 'in_consult' },
  { id: 'D-03', name: 'Dr. M. Das', specialty: 'Family Medicine', status: 'break' },
]

