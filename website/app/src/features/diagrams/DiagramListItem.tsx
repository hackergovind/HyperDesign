import { Pin } from 'lucide-react';
import type { Diagram } from '../../types';

interface DiagramListItemProps {
  diagram: Diagram;
  selected: boolean;
  active: boolean;
  onSelect: () => void;
  onOpen: () => void;
}

export function DiagramListItem({ diagram, selected, active, onSelect, onOpen }: DiagramListItemProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      onDoubleClick={onOpen}
      className={`w-full text-left px-3 py-2.5 rounded-xl border transition ${
        selected
          ? 'bg-n8n-400/15 border-n8n-600/55 dark:border-n8n-400/50 text-rock-0'
          : 'border-transparent hover:bg-rock-850 text-rock-200'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold truncate">{diagram.name}</span>
        <div className="flex items-center gap-1 shrink-0">
          {diagram.pinned && <Pin className="w-3 h-3 text-n8n-300" />}
          {active && (
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-500">
              OPEN
            </span>
          )}
        </div>
      </div>
      <div className="mt-1 flex items-center justify-between text-[10px] text-rock-400">
        <span className="truncate">{diagram.domain || 'Default domain'}</span>
        <span className="font-mono shrink-0">{diagram.placements.length} nodes</span>
      </div>
    </button>
  );
}
