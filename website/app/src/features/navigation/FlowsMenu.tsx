import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { DiagramFlow } from '../../types';

interface FlowsMenuProps {
  flows: DiagramFlow[];
  activeFlowId: string | null;
  activeFlow: DiagramFlow | null;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onSelectFlow: (flowId: string | null) => void;
  onFlowStepChange: (idx: number | null) => void;
  onCreateFlow: (name: string) => void;
}

export function FlowsMenu({
  flows,
  activeFlowId,
  activeFlow,
  open,
  onToggle,
  onClose,
  onSelectFlow,
  onFlowStepChange,
  onCreateFlow,
}: FlowsMenuProps) {
  const [newFlowName, setNewFlowName] = useState('');

  return (
    <div className="relative flex items-center">
      <button
        type="button"
        onClick={onToggle}
        className={`h-7 px-2.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition ${
          activeFlow
            ? 'bg-white shadow-sm text-n8n-300'
            : 'text-rock-300 hover:bg-white/70 hover:text-rock-0'
        }`}
      >
        <span className="truncate max-w-[120px]">{activeFlow ? activeFlow.name : 'Flows'}</span>
        <ChevronDown className="w-3 h-3 text-rock-400 shrink-0" />
      </button>
      {open && (
        <div className="absolute left-0 top-12 w-64 rounded-lg border border-rock-700 bg-rock-925 shadow-2xl p-2 z-50 space-y-1.5">
          <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-rock-400">
            Execution Flows
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectFlow(null);
              onFlowStepChange(null);
              onClose();
            }}
            className={`w-full px-2 py-1.5 rounded text-left text-xs ${
              !activeFlowId ? 'bg-rock-800 text-rock-0' : 'text-rock-300 hover:bg-rock-800/60'
            }`}
          >
            Show all connections
          </button>
          {flows.map((flow) => (
            <button
              key={flow.id}
              type="button"
              onClick={() => {
                onSelectFlow(flow.id);
                onFlowStepChange(flow.steps.length > 0 ? 0 : null);
                onClose();
              }}
              className={`w-full px-2 py-1.5 rounded text-left text-xs flex items-center justify-between ${
                activeFlowId === flow.id
                  ? 'bg-n8n-400/15 text-n8n-300 font-medium'
                  : 'text-rock-200 hover:bg-rock-800/60'
              }`}
            >
              <span className="truncate">{flow.name}</span>
              <span className="text-[10px] text-rock-400">{flow.steps.length} steps</span>
            </button>
          ))}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newFlowName.trim()) return;
              onCreateFlow(newFlowName.trim());
              setNewFlowName('');
              onClose();
            }}
            className="pt-1.5 border-t border-rock-750 flex gap-1.5"
          >
            <input
              value={newFlowName}
              onChange={(e) => setNewFlowName(e.target.value)}
              placeholder="New flow..."
              className="flex-1 rounded bg-rock-950 border border-rock-700 px-2 py-1 text-xs text-rock-100 focus:outline-none focus:border-n8n-400"
            />
            <button type="submit" className="px-2 py-1 rounded bg-rock-800 hover:bg-rock-700 text-xs">
              +
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
