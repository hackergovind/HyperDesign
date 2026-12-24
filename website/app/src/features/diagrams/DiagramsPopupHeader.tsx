import { Layers, X } from 'lucide-react';

export function DiagramsPopupHeader({ l1Count, onClose }: { l1Count: number; onClose: () => void }) {
  return (
    <div className="px-5 py-3.5 border-b border-rock-750 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="h-8 w-8 rounded-lg bg-n8n-400/20 border border-n8n-600/50 dark:border-n8n-400/40 flex items-center justify-center text-n8n-300 shrink-0">
          <Layers className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-bold text-rock-0 flex items-center gap-2">
            <span>Diagrams</span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-n8n-400/25 border border-n8n-600/35 dark:border-n8n-400/35 text-n8n-300">
              L1 Projects ({l1Count})
            </span>
          </div>
          <div className="text-[11px] text-rock-400 truncate">
            Select a main L1 project — open L2/L3 workflows directly from nodes inside the canvas
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="h-8 w-8 rounded-lg hover:bg-rock-800 flex items-center justify-center text-rock-400 hover:text-rock-0 transition"
        title="Close"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
