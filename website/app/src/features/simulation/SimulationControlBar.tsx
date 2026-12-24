import { Flame, Layers, Play, X } from 'lucide-react';
import { verdictBadgeClass, type Verdict } from './simTone';

interface SimulationControlBarProps {
  verdict: Verdict | undefined;
  onLoadProdTemplate: () => void;
  onRunTest: () => void;
  onClose: () => void;
}

export function SimulationControlBar({
  verdict,
  onLoadProdTemplate,
  onRunTest,
  onClose,
}: SimulationControlBarProps) {
  return (
    <div className="px-4 py-2.5 border-b border-rock-750 flex flex-wrap items-center justify-between gap-2 bg-rock-950">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="h-7 w-7 rounded-lg bg-n8n-400 text-neutral-900 flex items-center justify-center shrink-0">
          <Flame className="w-4 h-4" />
        </div>
        <div className="leading-tight">
          <div className="text-xs font-bold text-rock-0 flex items-center gap-2">
            <span>Production Stress-Test Lab</span>
            {verdict && (
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${verdictBadgeClass(
                  verdict
                )}`}
              >
                {verdict}
              </span>
            )}
          </div>
          <div className="text-[10px] text-rock-400">
            Simulate real concurrent users, chaos crashes & SPOF audits on your live graph
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={onLoadProdTemplate}
          className="h-8 px-2.5 rounded-lg bg-rock-800 hover:bg-rock-700 border border-rock-700 text-[11px] font-semibold text-rock-100 flex items-center gap-1.5 transition"
          title="Load a full production-ready 10K-user architecture onto this diagram"
        >
          <Layers className="w-3.5 h-3.5 text-n8n-300" />
          <span>Load 10K Stack</span>
        </button>

        <button
          type="button"
          data-testid="sim-run-button"
          onClick={onRunTest}
          className="h-8 px-3.5 rounded-lg bg-n8n-400 hover:bg-n8n-500 text-neutral-900 text-[11px] font-bold flex items-center gap-1.5 shadow-sm transition"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Run Stress Test</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          className="h-8 w-8 rounded-lg hover:bg-rock-800 flex items-center justify-center text-rock-400 hover:text-rock-0 transition"
          title="Close Test Lab"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
