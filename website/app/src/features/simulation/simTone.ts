import type { SimulationResult } from '../../simulation/engine';

export type NodeResult = SimulationResult['nodeResults'][string];
export type TraceLine = SimulationResult['trace'][number];
export type Finding = SimulationResult['findings'][number];
export type Verdict = SimulationResult['verdict'];

export function verdictBadgeClass(verdict: Verdict | undefined): string {
  if (verdict === 'PASS') return 'bg-emerald-500/15 border-emerald-600/40 text-[#15803d] dark:text-[#4ade80]';
  if (verdict === 'DEGRADED') return 'bg-amber-500/15 border-amber-500/40 text-[#b45309] dark:text-[#fcd34d]';
  if (verdict === 'CRASHED') return 'bg-red-500/15 border-red-500/50 text-[#b91c1c] dark:text-[#fca5a5]';
  return 'bg-rock-800 border-rock-700 text-rock-300';
}

export function utilizationBarColor(status: NodeResult['status']): string {
  if (status === 'crashed' || status === 'overloaded' || status === 'offline') return 'bg-red-500';
  if (status === 'warning' || status === 'shedding' || status === 'circuit_open') return 'bg-amber-500';
  return 'bg-emerald-500';
}

export function statusBadgeClass(status: NodeResult['status']): string {
  if (status === 'healthy') return 'bg-emerald-500/15 text-[#15803d] dark:text-[#4ade80]';
  if (status === 'warning' || status === 'shedding' || status === 'circuit_open') {
    return 'bg-amber-500/15 text-[#b45309] dark:text-[#fcd34d]';
  }
  return 'bg-red-500/15 text-[#b91c1c] dark:text-[#fca5a5]';
}

export function traceLevelClass(level: TraceLine['level']): string {
  if (level === 'error') return 'text-[#b91c1c] dark:text-[#fca5a5] font-semibold';
  if (level === 'warn') return 'text-[#b45309] dark:text-[#fcd34d]';
  if (level === 'ok') return 'text-[#15803d] dark:text-[#4ade80]';
  return 'text-rock-200';
}

export function findingCardClass(severity: Finding['severity']): string {
  if (severity === 'critical') return 'border-red-500/40 bg-red-500/10';
  if (severity === 'warning') return 'border-amber-500/40 bg-amber-500/10';
  return 'border-emerald-600/35 bg-emerald-500/10';
}
