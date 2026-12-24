import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { DiagramFlow } from '../../types';

interface FlowPlaybackBarProps {
  flow: DiagramFlow;
  stepIndex: number | null;
  onFlowStepChange: (idx: number | null) => void;
  onSelectFlow: (flowId: string | null) => void;
}

export function FlowPlaybackBar({ flow, stepIndex, onFlowStepChange, onSelectFlow }: FlowPlaybackBarProps) {
  return (
    <div className="fixed left-1/2 -translate-x-1/2 top-[66px] z-30 h-9 px-3 rounded-lg bg-rock-925 border border-n8n-400/60 flex items-center gap-2 text-xs shadow-xl">
      <button
        type="button"
        onClick={() =>
          onFlowStepChange(
            stepIndex === null ? 0 : (stepIndex - 1 + flow.steps.length) % flow.steps.length
          )
        }
        className="text-rock-300 hover:text-n8n-400"
      >
        <ChevronLeft className="w-3.5 h-3.5" />
      </button>
      <span className="text-n8n-400 font-semibold tabular-nums">
        Step {(stepIndex ?? 0) + 1}/{flow.steps.length}:
      </span>
      <span className="text-rock-100 max-w-[260px] truncate">
        {flow.steps[stepIndex ?? 0]?.description}
      </span>
      <button
        type="button"
        onClick={() =>
          onFlowStepChange(stepIndex === null ? 0 : (stepIndex + 1) % flow.steps.length)
        }
        className="text-rock-300 hover:text-n8n-400"
      >
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => {
          onSelectFlow(null);
          onFlowStepChange(null);
        }}
        className="text-rock-400 hover:text-rock-0 ml-1"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
