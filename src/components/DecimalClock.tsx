import { toDecimalTime } from "../lib/decimalTime";
import { toDecimalDate, formatDecimalDate } from "../lib/decimalDate";
import DayProgress from "./DayProgress";

interface Props {
  now: Date;
}

const LABELS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function DecimalClock({ now }: Props) {
  const time = toDecimalTime(now);
  const date = toDecimalDate(now);

  const mm = String(time.minute).padStart(2, "0");
  const ss = String(time.second).padStart(2, "0");

  const progress = time.raw / 100_000;

  return (
    <div className="text-center w-full max-w-md mx-auto">
      <p className="text-xs font-sans tracking-widest uppercase text-accent/70 mb-1">
        Decimal Time
      </p>
      <time className="block font-mono text-6xl sm:text-7xl md:text-8xl font-light tracking-tight tabular-nums text-white">
        {time.hour}
        <span className="text-accent">:</span>
        {mm}
        <span className="text-accent">:</span>
        {ss}
      </time>
      <div className="mt-2">
        <DayProgress segments={10} progress={progress} labels={LABELS} accent />
      </div>
      <p className="mt-1 font-mono text-lg sm:text-xl text-accent/60 tracking-wide">
        {formatDecimalDate(date)}
      </p>
    </div>
  );
}
