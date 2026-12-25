import { Maximize2, Minus, Plus } from 'lucide-react';

interface ZoomControlsProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomReset: () => void;
}

const ZOOM_BUTTON =
  'h-9 w-9 rounded-lg bg-rock-925 hover:bg-rock-800 border border-rock-600 text-rock-200 hover:text-rock-0 flex items-center justify-center shadow-sm transition';

export function ZoomControls({ zoom, onZoomIn, onZoomOut, onZoomReset }: ZoomControlsProps) {
  return (
    <div
      data-testid="diagram-zoom-controls"
      className="fixed left-14 sm:left-[72px] bottom-[62px] lg:bottom-4 z-20 lg:z-30 flex items-center gap-1 sm:gap-1.5"
    >
      <button
        type="button"
        data-testid="diagram-zoom-reset"
        onClick={onZoomReset}
        className={ZOOM_BUTTON}
        title="Zoom to fit & center"
      >
        <Maximize2 className="w-4 h-4" />
      </button>

      <button
        type="button"
        data-testid="diagram-zoom-in"
        onClick={onZoomIn}
        className={ZOOM_BUTTON}
        title="Zoom in"
      >
        <Plus className="w-4 h-4" />
      </button>

      <span
        data-testid="diagram-zoom-level"
        className="h-9 px-2.5 rounded-lg bg-rock-925 border border-rock-750 text-xs font-medium tabular-nums text-rock-200 flex items-center justify-center min-w-[48px]"
      >
        {Math.round(zoom * 100)}%
      </span>

      <button
        type="button"
        data-testid="diagram-zoom-out"
        onClick={onZoomOut}
        className={ZOOM_BUTTON}
        title="Zoom out"
      >
        <Minus className="w-4 h-4" />
      </button>
    </div>
  );
}
