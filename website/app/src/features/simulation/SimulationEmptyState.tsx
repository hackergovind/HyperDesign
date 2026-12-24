import { Gauge } from 'lucide-react';

export function SimulationEmptyState() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center gap-2 text-xs text-rock-400">
      <Gauge className="w-7 h-7 text-rock-500" />
      <div>
        Click <strong className="text-rock-0">Run Stress Test</strong> to simulate traffic across your
        architecture, or <strong className="text-rock-0">Load 10K Stack</strong> to test a full
        production setup.
      </div>
    </div>
  );
}
