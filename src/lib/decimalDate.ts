export interface DecimalDate {
  year: number;
  month: number | null;
  day: number;
  isIntercalary: boolean;
  intercalaryDay: number | null;
  dayOfYear: number;
}

const DAYS_PER_MONTH = 36;
const MONTHS_PER_YEAR = 10;
const REGULAR_DAYS = DAYS_PER_MONTH * MONTHS_PER_YEAR; // 360

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function dayOfYear(date: Date): number {
  const start = Date.UTC(date.getUTCFullYear(), 0, 1);
  const now = Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate()
  );
  return Math.floor((now - start) / 86_400_000) + 1;
}

/**
 * Convert a JS Date to the decimal calendar.
 *
 * 10 months of 36 days each (360), plus 5 intercalary days at year-end
 * (6 in leap years). Uses UTC.
 */
export function toDecimalDate(date: Date): DecimalDate {
  const year = date.getUTCFullYear();
  const doy = dayOfYear(date);

  if (doy > REGULAR_DAYS) {
    const intercalaryDay = doy - REGULAR_DAYS;
    return {
      year,
      month: null,
      day: intercalaryDay,
      isIntercalary: true,
      intercalaryDay,
      dayOfYear: doy,
    };
  }

  const month = Math.ceil(doy / DAYS_PER_MONTH);
  const day = ((doy - 1) % DAYS_PER_MONTH) + 1;

  return {
    year,
    month,
    day,
    isIntercalary: false,
    intercalaryDay: null,
    dayOfYear: doy,
  };
}

export function formatDecimalDate(d: DecimalDate): string {
  if (d.isIntercalary) {
    return `${d.year} · Intercalary Day ${d.intercalaryDay}`;
  }
  return `${d.year} · Month ${d.month} · Day ${d.day}`;
}

export function daysInGregorianMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function gregorianMonthStartDay(year: number, month: number): number {
  return new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
}

export function gregorianToDoy(year: number, month: number, day: number): number {
  const start = Date.UTC(year, 0, 1);
  const target = Date.UTC(year, month - 1, day);
  return Math.floor((target - start) / 86_400_000) + 1;
}

export function doyToGregorian(year: number, doy: number): { month: number; day: number } {
  const date = new Date(Date.UTC(year, 0, doy));
  return { month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}

export function decimalToDoy(month: number, day: number): number {
  return (month - 1) * DAYS_PER_MONTH + day;
}

export function intercalaryToDoy(intercalaryDay: number): number {
  return REGULAR_DAYS + intercalaryDay;
}

export function doyToDecimal(doy: number): { month: number | null; day: number; isIntercalary: boolean } {
  if (doy > REGULAR_DAYS) {
    return { month: null, day: doy - REGULAR_DAYS, isIntercalary: true };
  }
  const month = Math.ceil(doy / DAYS_PER_MONTH);
  const day = ((doy - 1) % DAYS_PER_MONTH) + 1;
  return { month, day, isIntercalary: false };
}

export { isLeapYear, dayOfYear, DAYS_PER_MONTH, MONTHS_PER_YEAR, REGULAR_DAYS };
