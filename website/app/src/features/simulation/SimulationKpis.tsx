import type { ReactNode } from 'react';
import { Activity, AlertTriangle, CheckCircle2, DollarSign, Zap } from 'lucide-react';
import type { SimulationResult } from '../../simulation/engine';

function KpiCard({ label, icon, value }: { label: string; icon: ReactNode; value: ReactNode }) {
  return (
    <div className="rounded-lg border border-rock-750 bg-rock-925 p-2.5">
      <div className="text-[10px] text-rock-400 flex items-center gap-1">
        {icon} {label}
      </div>
      <div className="mt-0.5 text-lg font-bold tabular-nums text-rock-0">{value}</div>
    </div>
  );
}

function toneByThreshold(value: number, good: (v: number) => boolean, warn: (v: number) => boolean) {
  if (good(value)) return 'text-[#15803d] dark:text-[#4ade80]';
  if (warn(value)) return 'text-[#b45309] dark:text-[#fcd34d]';
  return 'text-[#b91c1c] dark:text-[#fca5a5]';
}

export function SimulationKpis({ result }: { result: SimulationResult }) {
  const availTone = toneByThreshold(result.availabilityPct, (v) => v >= 99, (v) => v >= 90);
  const errTone = toneByThreshold(result.errorRatePct, (v) => v === 0, (v) => v < 5);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
      <KpiCard
        label="Availability"
        icon={<CheckCircle2 className="w-3 h-3 text-[#15803d] dark:text-[#4ade80]" />}
        value={<span className={availTone}>{result.availabilityPct}%</span>}
      />
      <KpiCard
        label="Throughput"
        icon={<Zap className="w-3 h-3 text-n8n-300" />}
        value={
          <>
            {result.throughputRps.toLocaleString()}{' '}
            <span className="text-[10px] font-normal text-rock-400">RPS</span>
          </>
        }
      />
      <KpiCard
        label="p95 / p99 Latency"
        icon={<Activity className="w-3 h-3 text-blue-500" />}
        value={
          <>
            {result.p95LatencyMs}{' '}
            <span className="text-[10px] font-normal text-rock-400">/ {result.p99LatencyMs}ms</span>
          </>
        }
      />
      <KpiCard
        label="Error Rate"
        icon={<AlertTriangle className="w-3 h-3 text-red-500" />}
        value={<span className={errTone}>{result.errorRatePct}%</span>}
      />
      <KpiCard
        label="Est. Infra Cost"
        icon={<DollarSign className="w-3 h-3 text-purple-500" />}
        value={
          <>
            ${result.monthlyCostUsd.toLocaleString()}
            <span className="text-[10px] font-normal text-rock-400">/mo</span>
          </>
        }
      />
    </div>
  );
}
