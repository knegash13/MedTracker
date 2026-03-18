import { useState, useEffect } from "react";
import { getMedications, updateMedication, deleteMedication } from "../services/localStorageService";
import { format } from "date-fns";
import { getNextDoseInfo } from "../utils/doseUtils";


export default function MedicationList() {
  const [medications, setMedications] = useState([]);

  // Load medications from localStorage
  useEffect(() => {
    setMedications(getMedications());
  }, []);

  // Mark as taken
  const markTaken = (id) => {
    const now = new Date().toISOString();
    updateMedication(id, { lastTaken: now });
    setMedications(getMedications());
  };

  // Delete a medication
  const handleDelete = (id) => {
    deleteMedication(id);
    setMedications(getMedications());
  };

  if (medications.length === 0) {
    return <p className="text-center mt-4 text-muted">No medications added yet.</p>;
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      {medications.map((med) => (
        (() => {
          const doseInfo = getNextDoseInfo(med);
          return (
        <div key={med.id} 
             className="p-4 mb-4 bg-card rounded shadow flex justify-between items-center">
          <div>
            <h3 className="font-bold text-accent">{med.name}</h3>
            <p className="text-muted">Dosage: {med.dosage}</p>
            <p className="text-muted">
              Times per day: {med.timesPerDay} | Last taken: {med.lastTaken ? format(new Date(med.lastTaken), "PPpp") : "Never"}
            </p>
            <p
              className={`text-sm mt-1 ${
                doseInfo.status === "overdue"
                  ? "text-red-500"
                  : doseInfo.status === "due"
                  ? "text-yellow-500"
                  : "text-green-500"
              }`}
            > {doseInfo.label}
            </p>

          </div>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => markTaken(med.id)}
              className="bg-accent text-white p-1 rounded hover:bg-blue-600"
            >
              Mark Taken
            </button>
            <button
              onClick={() => handleDelete(med.id)}
              className="bg-red-500 text-white p-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </div>
          );
        })()
      ))}
    </div>
  );
}
