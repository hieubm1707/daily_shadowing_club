const HEIGHTS = [30, 55, 80, 45, 100, 65, 85, 40, 70, 95, 50, 75, 35, 60, 90, 45, 70, 30];

export function Waveform({
  bars = 18,
  className = "",
  barClassName = "bg-brand-400",
  animated = true,
}: {
  bars?: number;
  className?: string;
  barClassName?: string;
  animated?: boolean;
}) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-[3px] ${className}`}>
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className={`w-[3px] origin-center rounded-full ${barClassName} ${animated ? "animate-wave" : ""}`}
          style={{
            height: `${HEIGHTS[i % HEIGHTS.length]}%`,
            animationDelay: `${(i * 97) % 1100}ms`,
          }}
        />
      ))}
    </div>
  );
}
