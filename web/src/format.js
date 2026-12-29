// Today's date in Riyadh, written like 2026-12-29.
export const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Riyadh" });

export function formatDate(date) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatPrice(price) {
  if (price === "coursera") return "Monthly Coursera subscription";
  if (price === "udacity") return "Monthly Udacity subscription";
  return price ?? "Price on the official page";
}

// Programs that are not past their closing date, nearest date first.
export function openPrograms(programs, type) {
  return programs
    .filter((program) => program.type === type)
    .filter((program) => program.closesOn === null || program.closesOn >= today)
    .sort((a, b) => (a.closesOn ?? "9999").localeCompare(b.closesOn ?? "9999"));
}
