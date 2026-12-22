/** Local calendar day as "YYYY-MM-DD" (toISOString would use UTC and can shift the day) */
export const toDateInputValue = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

export const addDays = (date: Date, days: number): Date => {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + days);
  return next;
};

/** Reads "YYYY-MM-DD" as a local calendar day; null if it is not a real date */
export const parseDateInputValue = (value: string): Date | null => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) {
    return null;
  }
  return date;
};

/** Formats a date in the given language; "YYYY-MM-DD" values are read as local days */
export const formatDate = (
  value: string | Date,
  language: string,
  options: Intl.DateTimeFormatOptions = { dateStyle: "long" }
): string => {
  const date =
    typeof value === "string"
      ? parseDateInputValue(value) ?? new Date(value)
      : value;
  if (isNaN(date.getTime())) return "";
  try {
    return new Intl.DateTimeFormat(language, options).format(date);
  } catch {
    return date.toLocaleDateString();
  }
};
