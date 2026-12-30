import { HOURS, type Scent } from "@/lib/scents";

const W = 1000;
const H = 300;

function area(peak: number, spread: number, height: number) {
  const steps = 60;
  let d = `M0 ${H}`;
  for (let i = 0; i <= steps; i++) {
    const hour = (i / steps) * HOURS;
    const y = H - H * height * Math.exp(-((hour - peak) ** 2) / (2 * spread ** 2));
    d += `L${((i / steps) * W).toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}L${W} ${H}Z`;
}

export function HourChart({ scent, className }: { scent: Scent; className?: string }) {
  const order = scent.notes.map((n) => `${n.name} is strongest around hour ${Math.round(n.peak)}`).join(", ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`${scent.name}: ${order}`} className={className}>
      {scent.notes.map((n) => (
        <path key={n.name} d={area(n.peak, n.spread, n.height)} fill={n.colour} fillOpacity={0.93} />
      ))}
    </svg>
  );
}

export function HourAxis() {
  return (
    <div aria-hidden className="flex justify-between px-[4vw] pt-2 text-base tabular-nums">
      {["0", "3", "6", "9 hours"].map((h) => <span key={h}>{h}</span>)}
    </div>
  );
}
