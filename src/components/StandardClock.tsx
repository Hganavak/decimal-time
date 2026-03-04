import DayProgress from "./DayProgress";

interface Props {
  now: Date;
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function getUtcOffsetLabel(date: Date): string {
  const offsetMin = -date.getTimezoneOffset();
  const sign = offsetMin >= 0 ? "+" : "\u2212";
  const h = Math.floor(Math.abs(offsetMin) / 60);
  const m = Math.abs(offsetMin) % 60;
  return m === 0 ? `UTC${sign}${h}` : `UTC${sign}${h}:${pad(m)}`;
}

const LABELS = [0, 3, 6, 9, 12, 15, 18, 21, 24];

export default function StandardClock({ now }: Props) {
  const h = pad(now.getHours());
  const m = pad(now.getMinutes());
  const s = pad(now.getSeconds());

  const year = now.getFullYear();
  const month = now.toLocaleString("en-US", { month: "long" });
  const day = now.getDate();
  const offset = getUtcOffsetLabel(now);

  const progress =
    (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) / 86_400;

  return (
    <div className="text-center w-full max-w-md mx-auto">
      <p className="text-xs font-sans tracking-widest uppercase text-muted mb-1">
        Local Time <span className="normal-case text-gray-600">({offset})</span>
      </p>
      <time className="block font-mono text-2xl sm:text-3xl text-gray-500 tabular-nums">
        {h}<span className="text-gray-600">:</span>{m}<span className="text-gray-600">:</span>{s}
      </time>
      <div className="mt-1.5">
        <DayProgress segments={24} progress={progress} labels={LABELS} />
      </div>
      <p className="mt-0.5 font-sans text-sm text-gray-600">
        {day} {month} {year}
      </p>
    </div>
  );
}
