function localDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

// Save the calendar date selected in the customer's date picker.
export function saveDueDate(year: number, month: number, day: number): string {
  return new Date(year, month - 1, day).toISOString().slice(0, 10);
}

// Day of the month to highlight on the billing calendar.
export function dueDay(dueDate: string): number {
  return new Date(dueDate).getDate();
}

// Short months bill on their last day, without changing the plan's usual day.
export function monthlyDueDate(year: number, month: number, billingDay: number): string {
  const lastDay = new Date(Date.UTC(year, month, 0)).getDate();
  return localDate(new Date(year, month - 1, Math.min(billingDay, lastDay)));
}

// Anniversary in the following year; Feb 29 renews on Feb 28 in common years.
export function annualExpiry(start: string): string {
  const date = new Date(start);
  const month = date.getMonth();
  date.setFullYear(date.getFullYear() + 1);
  if (date.getMonth() !== month) date.setDate(0);
  return date.toISOString().slice(0, 10);
}

// Import a processor's UTC timestamp supplied without a zone suffix.
export function importPaymentTime(timestamp: string): string {
  const hasZone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(timestamp);
  return new Date(hasZone ? timestamp : `${timestamp}Z`).toISOString();
}

// Repeat tomorrow at the same wall-clock time in the scheduler's zone.
export function nextReminder(localTime: string): string {
  const next = new Date(Date.parse(localTime) + 86_400_000);
  return `${localDate(next)}T${next.toTimeString().slice(0, 5)}`;
}

export function normalizeTransaction(timestampWithOffset: string): string {
  return new Date(timestampWithOffset).toISOString();
}

// Reporting hasn't settled which zone owns a payment's business date.
export function paymentBusinessDate(timestampWithOffset: string): string {
  return new Date(timestampWithOffset).toISOString().slice(0, 10);
}
