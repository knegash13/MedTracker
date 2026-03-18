import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { addMedication } from "../services/localStorageService";

export default function AddMedicationForm() {
  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [timesPerDay, setTimesPerDay] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !dosage) return;

    const newMed = {
      id: uuidv4(),
      name,
      dosage,
      timesPerDay,
      lastTaken: null
    };

    addMedication(newMed);
    setName("");
    setDosage("");
    setTimesPerDay(1);

    alert("Medication added!");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-card rounded shadow max-w-md mx-auto mt-8">
      <h2 className="text-xl font-bold mb-4 text-accent">Add Medication</h2>

      <label className="block mb-2">Name:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
        placeholder="Medication Name"
      />

      <label className="block mb-2">Dosage:</label>
      <input
        type="text"
        value={dosage}
        onChange={(e) => setDosage(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
        placeholder="10mg"
      />

      <label className="block mb-2">Times per day:</label>
      <input
        type="number"
        value={timesPerDay}
        onChange={(e) => setTimesPerDay(Number(e.target.value))}
        className="w-full p-2 mb-4 border rounded"
        min="1"
        max="10"
      />

      <button type="submit" className="w-full bg-accent text-white p-2 rounded hover:bg-blue-600">
        Add Medication
      </button>
    </form>
  );
}
