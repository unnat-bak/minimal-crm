export function formatCreatedAt(date: Date): string {
  const hours = date.getHours();
  const period = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  const month = date.toLocaleString("en-US", { month: "short" });
  const day = date.getDate();
  return `${hour12}${period}, ${month} ${day}`;
}

export function formatDueDate(date: Date | null): string {
  if (!date) return "Empty..";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function padIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function toDateInputValue(date: Date | null): string {
  if (!date) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
