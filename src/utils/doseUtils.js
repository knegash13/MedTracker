import { addHours, isAfter, formatDistanceToNow } from "date-fns";

export function getNextDoseInfo(med) {
  if (!med.lastTaken) {
    return { status: "not_taken", text: "Not taken yet" };
  }

  const hoursBetweenDoses = 24 / med.timesPerDay;
  const nextDoseTime = addHours(new Date(med.lastTaken), hoursBetweenDoses);

  if (isAfter(new Date(), nextDoseTime)) {
    return { status: "overdue", text: "Dose overdue" };
  }

  return {
    status: "upcoming",
    text: `Next dose in ${formatDistanceToNow(nextDoseTime)}`
  };
}
