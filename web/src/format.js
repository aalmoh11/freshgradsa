// Today's date in Riyadh, written like 2026-12-29.
export const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Riyadh" });

export function formatDate(date) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("ar-SA-u-ca-gregory-nu-latn", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function nextDate(program) {
  return program.closesOn ?? program.startsOn ?? "9999";
}

// Programs that have not closed or started yet, nearest date first.
export function openPrograms(programs, type) {
  return programs
    .filter((program) => program.type === type)
    .filter((program) => program.closesOn === null || program.closesOn >= today)
    .filter((program) => !program.startsOn || program.startsOn >= today)
    .sort((a, b) => nextDate(a).localeCompare(nextDate(b)));
}
