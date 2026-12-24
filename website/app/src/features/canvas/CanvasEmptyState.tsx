import { Plus, Sparkles } from 'lucide-react';

interface CanvasEmptyStateProps {
  onAddFirst: () => void;
  onLoadSample: () => void;
}

export function CanvasEmptyState({ onAddFirst, onLoadSample }: CanvasEmptyStateProps) {
  return (
    <div
      data-testid="empty-diagram-helper"
      className="pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center gap-4 z-10"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onAddFirst();
        }}
        className="w-24 h-24 rounded-xl border-2 border-dashed border-rock-600 hover:border-n8n-400 bg-rock-925/80 hover:bg-rock-850 flex items-center justify-center text-rock-300 hover:text-n8n-400 transition shadow-lg"
        title="Add first step"
      >
        <Plus className="w-8 h-8" />
      </button>
      <p className="text-sm font-medium text-rock-200 leading-snug">Add first step…</p>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onLoadSample();
        }}
        className="px-3.5 py-2 rounded-lg bg-rock-800 hover:bg-rock-700 border border-rock-600 text-xs font-medium text-n8n-300 flex items-center gap-1.5 transition"
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>Load sample workflow</span>
      </button>
    </div>
  );
}
