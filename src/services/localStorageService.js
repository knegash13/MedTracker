// localStorageService.js

const STORAGE_KEY = "epilepsyTrackerMedications";

// Get all medications
export function getMedications() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

// Save all medications
export function saveMedications(medications) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(medications));
}

// Add a new medication
export function addMedication(medication) {
  const medications = getMedications();
  medications.push(medication);
  saveMedications(medications);
}

// Delete a medication by ID
export function deleteMedication(id) {
  let medications = getMedications();
  medications = medications.filter((med) => med.id !== id);
  saveMedications(medications);
}

// Update a medication by ID
export function updateMedication(id, updatedData) {
  let medications = getMedications();
  medications = medications.map((med) =>
    med.id === id ? { ...med, ...updatedData } : med
  );
  saveMedications(medications);
}
