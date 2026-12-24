import { Shuffle } from 'lucide-react';
import type { DiagramFlow } from '../../types';

interface DiagramFlowsSectionProps {
  flows: DiagramFlow[];
  onOpenFlow: (flowId: string) => void;
}

export function DiagramFlowsSection({ flows, onOpenFlow }: DiagramFlowsSectionProps) {
  if (flows.length === 0) return null;
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-wider text-rock-400 mb-2">
        Flows ({flows.length})
      </div>
      <div className="space-y-1.5">
        {flows.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onOpenFlow(f.id)}
            className="w-full px-3 py-2 rounded-lg bg-rock-900 hover:bg-rock-850 border border-rock-750 text-left flex items-center justify-between transition"
          >
            <span className="text-xs font-medium text-rock-100 flex items-center gap-2 truncate">
              <Shuffle className="w-3.5 h-3.5 text-n8n-300 shrink-0" />
              <span className="truncate">{f.name}</span>
            </span>
            <span className="text-[10px] text-rock-400 shrink-0">{f.steps.length} steps →</span>
          </button>
        ))}
      </div>
    </div>
  );
}
