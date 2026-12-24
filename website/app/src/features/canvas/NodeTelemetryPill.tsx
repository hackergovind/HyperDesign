import type { SimulationResult } from '../../simulation/engine';

type NodeResult = SimulationResult['nodeResults'][string];

export function NodeTelemetryPill({ nr }: { nr: NodeResult }) {
  const pillCls =
    nr.status === 'crashed' || nr.status === 'overloaded' || nr.status === 'offline'
      ? 'bg-red-600 text-white border-red-700'
      : nr.status === 'warning' || nr.status === 'shedding' || nr.status === 'circuit_open'
      ? 'bg-amber-500 text-neutral-950 border-amber-600'
      : 'bg-emerald-600 text-white border-emerald-700';
  const label =
    nr.status === 'offline'
      ? 'OFFLINE'
      : nr.status === 'crashed'
      ? `CRASH ${nr.utilizationPct}%`
      : nr.status === 'overloaded'
      ? `OVLD ${nr.utilizationPct}%`
      : nr.status === 'shedding'
      ? `429 SHED ${nr.errorRatePct}%`
      : nr.status === 'circuit_open'
      ? 'CB OPEN'
      : `${nr.utilizationPct}% · ${nr.p95LatencyMs}ms`;
  return (
    <div
      className={`pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full text-[9px] font-bold font-mono whitespace-nowrap border shadow-sm z-10 ${pillCls}`}
    >
      {label}
    </div>
  );
}
