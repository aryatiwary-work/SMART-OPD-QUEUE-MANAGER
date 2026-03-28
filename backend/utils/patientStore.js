let patients = []

export function getPatients() {
  return patients
}

export function addPatient(patient) {
  patients.push(patient)
  return patient
}

export function resetPatients() {
  patients = []
  return patients
}
