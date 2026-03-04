interface Props {
  segments: number;
  progress: number;
  labels: number[];
  accent?: boolean;
}

export default function DayProgress({ segments, progress, labels, accent }: Props) {
  const filledColor = accent ? "bg-accent" : "bg-gray-500";
  const emptyColor = accent ? "bg-accent/15" : "bg-gray-800";
  const labelColor = accent ? "text-accent/50" : "text-gray-600";

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex gap-[1.5px] h-1.5 rounded-full overflow-hidden">
        {Array.from({ length: segments }, (_, i) => {
          const segStart = i / segments;
          const segEnd = (i + 1) / segments;
          const isFull = progress >= segEnd;
          const isPartial = !isFull && progress > segStart;
          const fillPct = isPartial
            ? ((progress - segStart) / (segEnd - segStart)) * 100
            : 0;

          return (
            <div key={i} className={`flex-1 ${emptyColor} relative overflow-hidden`}>
              {isFull && <div className={`absolute inset-0 ${filledColor}`} />}
              {isPartial && (
                <div
                  className={`absolute inset-y-0 left-0 ${filledColor}`}
                  style={{ width: `${fillPct}%` }}
                />
              )}
            </div>
          );
        })}
      </div>
      <div className="relative h-3 mt-0.5">
        {labels.map((l) => (
          <span
            key={l}
            className={`absolute text-[8px] font-mono ${labelColor} -translate-x-1/2`}
            style={{ left: `${(l / segments) * 100}%` }}
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}
