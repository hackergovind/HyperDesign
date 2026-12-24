import type { SimulationResult } from '../../simulation/engine';

type EdgeSim = SimulationResult['edgeResults'][string];

interface EdgeStrokeInput {
  isInvalid: boolean;
  edgeSim?: EdgeSim;
  isSelectedOrInFlow: boolean;
  isFuture: boolean;
}

export function resolveEdgeStroke({
  isInvalid,
  edgeSim,
  isSelectedOrInFlow,
  isFuture,
}: EdgeStrokeInput): string {
  if (isInvalid) return '#ef4444';
  if (edgeSim?.status === 'overloaded' || edgeSim?.status === 'offline') return '#ef4444';
  if (edgeSim?.status === 'warning') return '#f59e0b';
  if (edgeSim?.status === 'healthy' && edgeSim.rps > 0) return '#16a34a';
  if (isSelectedOrInFlow) return '#e1ff00';
  if (isFuture) return '#7c3aed';
  return '#9e6199';
}

export function particleDurationSec(rps: number): string {
  return Math.max(0.55, Math.min(2.6, 1800 / Math.max(200, rps))).toFixed(2);
}
