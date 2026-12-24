import { Minus, Plus } from 'lucide-react';

interface BoardZoomPillProps {
  zoom: number;
  onZoomOut: () => void;
  onZoomReset: () => void;
  onZoomIn: () => void;
}

export function BoardZoomPill({ zoom, onZoomOut, onZoomReset, onZoomIn }: BoardZoomPillProps) {
  return (
    <div
      data-board-ui="true"
      className="absolute right-3 bottom-3 z-20 h-9 px-2 rounded-xl bg-white border border-neutral-200 shadow-sm flex items-center gap-1 text-xs"
    >
      <button
        type="button"
        onClick={onZoomOut}
        className="h-6 w-6 rounded hover:bg-neutral-100 flex items-center justify-center text-neutral-600"
        title="Zoom out"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={onZoomReset}
        className="min-w-[40px] text-center font-medium text-neutral-700 tabular-nums"
        title="Reset zoom"
      >
        {Math.round(zoom * 100)}%
      </button>
      <button
        type="button"
        onClick={onZoomIn}
        className="h-6 w-6 rounded hover:bg-neutral-100 flex items-center justify-center text-neutral-600"
        title="Zoom in"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
