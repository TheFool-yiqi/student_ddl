import { addDays, differenceInCalendarDays, format, parseISO, startOfDay } from "date-fns";

export function startOfToday(today: Date = new Date()): Date {
  return startOfDay(today);
}

export function parseDueDate(dueDate: string): Date {
  return startOfDay(parseISO(dueDate));
}

export function formatDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function getDaysUntilDue(dueDate: string, today: Date = new Date()): number {
  return differenceInCalendarDays(parseDueDate(dueDate), startOfToday(today));
}

export function isDueToday(dueDate: string, today: Date = new Date()): boolean {
  return getDaysUntilDue(dueDate, today) === 0;
}

/** Rolling 7-day window: today through today+6 (inclusive). */
export function isDueInRollingWeek(dueDate: string, today: Date = new Date()): boolean {
  const days = getDaysUntilDue(dueDate, today);
  return days >= 0 && days <= 6;
}

export function getRollingWeekEnd(today: Date = new Date()): Date {
  return addDays(startOfToday(today), 6);
}
