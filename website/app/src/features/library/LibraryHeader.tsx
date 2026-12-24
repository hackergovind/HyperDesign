import { X } from 'lucide-react';

interface LibraryHeaderProps {
  nodeCount: number;
  placedCount: number;
  onClose: () => void;
}

export function LibraryHeader({ nodeCount, placedCount, onClose }: LibraryHeaderProps) {
  return (
    <div className="px-4 py-3.5 border-b border-rock-750 flex items-start justify-between gap-2">
      <div className="min-w-0">
        <div className="text-[15px] font-semibold text-rock-0 leading-tight">
          What happens next?
        </div>
        <div className="text-[11px] text-rock-400 mt-0.5">
          {nodeCount || 284} nodes · Drag or click to add ({placedCount} placed)
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="h-7 w-7 rounded-md hover:bg-rock-800 flex items-center justify-center text-rock-400 hover:text-rock-0 transition"
        title="Close nodes panel"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
