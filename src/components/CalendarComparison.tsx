import { useState, useCallback } from "react";
import {
  toDecimalDate,
  isLeapYear,
  daysInGregorianMonth,
  gregorianMonthStartDay,
  gregorianToDoy,
  doyToGregorian,
  decimalToDoy,
  intercalaryToDoy,
  doyToDecimal,
  DAYS_PER_MONTH,
  MONTHS_PER_YEAR,
} from "../lib/decimalDate";

interface Props {
  now: Date;
}

interface Selection {
  year: number;
  doy: number;
}

function NavHeader({
  label,
  onPrev,
  onNext,
  isHome,
  onHome,
}: {
  label: string;
  onPrev: () => void;
  onNext: () => void;
  isHome: boolean;
  onHome: () => void;
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <button
        onClick={onPrev}
        className="w-7 h-7 flex items-center justify-center rounded-md text-gray-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer text-sm"
      >
        &lsaquo;
      </button>
      <div className="text-center">
        <h3 className="text-xs font-sans tracking-widest uppercase text-muted">
          {label}
        </h3>
        {!isHome && (
          <button
            onClick={onHome}
            className="text-[10px] text-accent hover:text-white transition-colors cursor-pointer mt-0.5"
          >
            back to today
          </button>
        )}
      </div>
      <button
        onClick={onNext}
        className="w-7 h-7 flex items-center justify-center rounded-md text-gray-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer text-sm"
      >
        &rsaquo;
      </button>
    </div>
  );
}

const GREGORIAN_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function GregorianCalendar({
  now,
  selection,
  onSelect,
  viewYear,
  viewMonth,
  setViewYear,
  setViewMonth,
}: Props & {
  selection: Selection | null;
  onSelect: (sel: Selection) => void;
  viewYear: number;
  viewMonth: number;
  setViewYear: (y: number) => void;
  setViewMonth: (m: number) => void;
}) {
  const todayYear = now.getUTCFullYear();
  const todayMonth = now.getUTCMonth() + 1;
  const todayDay = now.getUTCDate();

  const isCurrentMonth = viewYear === todayYear && viewMonth === todayMonth;
  const totalDays = daysInGregorianMonth(viewYear, viewMonth);

  const rawStart = gregorianMonthStartDay(viewYear, viewMonth);
  const startOffset = (rawStart + 6) % 7;

  const cells: (number | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const selectedDayInView =
    selection && selection.year === viewYear
      ? (() => {
          const g = doyToGregorian(viewYear, selection.doy);
          return g.month === viewMonth ? g.day : null;
        })()
      : null;

  function prev() {
    if (viewMonth === 1) {
      setViewYear(viewYear - 1);
      setViewMonth(12);
    } else {
      setViewMonth(viewMonth - 1);
    }
  }

  function next() {
    if (viewMonth === 12) {
      setViewYear(viewYear + 1);
      setViewMonth(1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  }

  function goHome() {
    setViewYear(todayYear);
    setViewMonth(todayMonth);
  }

  function handleClick(day: number) {
    onSelect({ year: viewYear, doy: gregorianToDoy(viewYear, viewMonth, day) });
  }

  return (
    <div>
      <NavHeader
        label={`${GREGORIAN_MONTHS[viewMonth - 1]} ${viewYear}`}
        onPrev={prev}
        onNext={next}
        isHome={isCurrentMonth && !selection}
        onHome={goHome}
      />
      <div className="grid grid-cols-7 gap-px text-center text-xs">
        {WEEKDAYS.map((d) => (
          <div key={d} className="pb-1 text-gray-600 font-sans font-medium text-[10px]">
            {d}
          </div>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <div key={i} />;
          const isToday = isCurrentMonth && day === todayDay;
          const isSelected = day === selectedDayInView;
          return (
            <button
              key={i}
              onClick={() => handleClick(day)}
              className={`
                aspect-square flex items-center justify-center rounded-md font-mono text-xs cursor-pointer transition-colors
                ${isToday ? "bg-accent text-white font-bold" : ""}
                ${isSelected && !isToday ? "ring-1 ring-accent text-accent font-semibold" : ""}
                ${!isToday && !isSelected ? "text-gray-400 hover:bg-white/5 hover:text-white" : ""}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>
      <p className="mt-1.5 text-center text-[10px] text-gray-600 font-sans">
        {totalDays} days &middot; Month {viewMonth} of 12
      </p>
    </div>
  );
}

const TOTAL_PAGES = MONTHS_PER_YEAR + 1;

function DecimalCalendar({
  now,
  selection,
  onSelect,
  viewYear,
  viewPage,
  setViewYear,
  setViewPage,
}: Props & {
  selection: Selection | null;
  onSelect: (sel: Selection) => void;
  viewYear: number;
  viewPage: number;
  setViewYear: (y: number) => void;
  setViewPage: (p: number) => void;
}) {
  const decimal = toDecimalDate(now);
  const todayYear = decimal.year;
  const todayPage = decimal.isIntercalary ? TOTAL_PAGES : decimal.month!;
  const todayDay = decimal.day;

  const isCurrentPage = viewYear === todayYear && viewPage === todayPage;
  const isIntercalaryPage = viewPage === TOTAL_PAGES;
  const intercalaryCount = isLeapYear(viewYear) ? 6 : 5;

  const selectedDayInView =
    selection && selection.year === viewYear
      ? (() => {
          const dec = doyToDecimal(selection.doy);
          if (isIntercalaryPage && dec.isIntercalary) return dec.day;
          if (!isIntercalaryPage && !dec.isIntercalary && dec.month === viewPage) return dec.day;
          return null;
        })()
      : null;

  function prev() {
    if (viewPage === 1) {
      setViewYear(viewYear - 1);
      setViewPage(TOTAL_PAGES);
    } else {
      setViewPage(viewPage - 1);
    }
  }

  function next() {
    if (viewPage === TOTAL_PAGES) {
      setViewYear(viewYear + 1);
      setViewPage(1);
    } else {
      setViewPage(viewPage + 1);
    }
  }

  function goHome() {
    setViewYear(todayYear);
    setViewPage(todayPage);
  }

  function handleClick(day: number) {
    const doy = isIntercalaryPage
      ? intercalaryToDoy(day)
      : decimalToDoy(viewPage, day);
    onSelect({ year: viewYear, doy });
  }

  const label = isIntercalaryPage
    ? `Intercalary · ${viewYear}`
    : `Month ${viewPage} · ${viewYear}`;

  if (isIntercalaryPage) {
    return (
      <div>
        <NavHeader
          label={label}
          onPrev={prev}
          onNext={next}
          isHome={isCurrentPage && !selection}
          onHome={goHome}
        />
        <div className="grid grid-cols-6 gap-px text-center text-xs">
          {Array.from({ length: 6 }, (_, i) => i + 1).map((d) => {
            const exists = d <= intercalaryCount;
            if (!exists) return <div key={d} />;
            const isToday = isCurrentPage && decimal.isIntercalary && d === decimal.intercalaryDay;
            const isSelected = d === selectedDayInView;
            return (
              <button
                key={d}
                onClick={() => handleClick(d)}
                className={`
                  aspect-square flex items-center justify-center rounded-md font-mono text-xs cursor-pointer transition-colors
                  ${isToday ? "bg-accent text-white font-bold" : ""}
                  ${isSelected && !isToday ? "ring-1 ring-accent text-accent font-semibold" : ""}
                  ${!isToday && !isSelected ? "text-gray-400 hover:bg-white/5 hover:text-white" : ""}
                `}
              >
                {d}
              </button>
            );
          })}
        </div>
        <p className="mt-1.5 text-center text-[10px] text-gray-600 font-sans">
          {intercalaryCount} extra days &middot; {isLeapYear(viewYear) ? "Leap year" : "Common year"}
        </p>
      </div>
    );
  }

  const days = Array.from({ length: DAYS_PER_MONTH }, (_, i) => i + 1);

  return (
    <div>
      <NavHeader
        label={label}
        onPrev={prev}
        onNext={next}
        isHome={isCurrentPage && !selection}
        onHome={goHome}
      />
      <div className="grid grid-cols-6 gap-px text-center text-xs">
        {days.map((d) => {
          const isToday = isCurrentPage && !decimal.isIntercalary && d === todayDay;
          const isSelected = d === selectedDayInView;
          return (
            <button
              key={d}
              onClick={() => handleClick(d)}
              className={`
                aspect-square flex items-center justify-center rounded-md font-mono text-xs cursor-pointer transition-colors
                ${isToday ? "bg-accent text-white font-bold" : ""}
                ${isSelected && !isToday ? "ring-1 ring-accent text-accent font-semibold" : ""}
                ${!isToday && !isSelected ? "text-gray-400 hover:bg-white/5 hover:text-white" : ""}
              `}
            >
              {d}
            </button>
          );
        })}
      </div>
      <p className="mt-1.5 text-center text-[10px] text-gray-600 font-sans">
        {DAYS_PER_MONTH} days &middot; Month {viewPage} of {MONTHS_PER_YEAR}
      </p>
    </div>
  );
}

export default function CalendarComparison({ now }: Props) {
  const todayYear = now.getUTCFullYear();
  const todayGregMonth = now.getUTCMonth() + 1;
  const decimal = toDecimalDate(now);
  const todayDecPage = decimal.isIntercalary ? TOTAL_PAGES : decimal.month!;

  const [selection, setSelection] = useState<Selection | null>(null);

  const [gregYear, setGregYear] = useState(todayYear);
  const [gregMonth, setGregMonth] = useState(todayGregMonth);
  const [decYear, setDecYear] = useState(todayYear);
  const [decPage, setDecPage] = useState(todayDecPage);

  const handleGregorianSelect = useCallback((sel: Selection) => {
    setSelection(sel);
    const dec = doyToDecimal(sel.doy);
    setDecYear(sel.year);
    setDecPage(dec.isIntercalary ? TOTAL_PAGES : dec.month!);
  }, []);

  const handleDecimalSelect = useCallback((sel: Selection) => {
    setSelection(sel);
    const greg = doyToGregorian(sel.year, sel.doy);
    setGregYear(sel.year);
    setGregMonth(greg.month);
  }, []);

  const clearSelection = useCallback(() => {
    setSelection(null);
    setGregYear(todayYear);
    setGregMonth(todayGregMonth);
    setDecYear(todayYear);
    setDecPage(todayDecPage);
  }, [todayYear, todayGregMonth, todayDecPage]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <div className="bg-surface rounded-lg p-3 border border-border">
          <GregorianCalendar
            now={now}
            selection={selection}
            onSelect={handleGregorianSelect}
            viewYear={gregYear}
            viewMonth={gregMonth}
            setViewYear={setGregYear}
            setViewMonth={setGregMonth}
          />
        </div>
        <div className="bg-surface rounded-lg p-3 border border-border">
          <DecimalCalendar
            now={now}
            selection={selection}
            onSelect={handleDecimalSelect}
            viewYear={decYear}
            viewPage={decPage}
            setViewYear={setDecYear}
            setViewPage={setDecPage}
          />
        </div>
      </div>
      <p className="mt-3 text-center text-[10px] text-gray-600 font-sans">
        Click any date to see its equivalent in the other calendar
        {selection && (
          <>
            {" "}&middot;{" "}
            <button onClick={clearSelection} className="text-accent hover:text-white transition-colors cursor-pointer">
              clear selection
            </button>
          </>
        )}
      </p>
    </div>
  );
}
