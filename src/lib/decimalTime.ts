export interface DecimalTime {
  hour: number;
  minute: number;
  second: number;
  raw: number;
}

/**
 * Convert a JS Date to French Revolutionary-style decimal time.
 *
 * 10 decimal hours per day, 100 decimal minutes per hour, 100 decimal seconds
 * per minute — 100 000 decimal seconds total. Uses UTC so there's one universal
 * time for everyone.
 *
 * 1 decimal second = 86 400 / 100 000 = 0.864 SI seconds.
 */
export function toDecimalTime(date: Date): DecimalTime {
  const siSeconds =
    date.getUTCHours() * 3600 +
    date.getUTCMinutes() * 60 +
    date.getUTCSeconds() +
    date.getUTCMilliseconds() / 1000;

  const totalDecimalSeconds = siSeconds / 0.864;

  const hour = Math.floor(totalDecimalSeconds / 10_000);
  const minute = Math.floor((totalDecimalSeconds % 10_000) / 100);
  const second = Math.floor(totalDecimalSeconds % 100);

  return { hour, minute, second, raw: totalDecimalSeconds };
}

export function formatDecimalTime({ hour, minute, second }: DecimalTime): string {
  const mm = String(minute).padStart(2, "0");
  const ss = String(second).padStart(2, "0");
  return `${hour}:${mm}:${ss}`;
}
