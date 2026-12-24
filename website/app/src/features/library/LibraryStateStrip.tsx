import { Pause, Play, TriangleAlert } from 'lucide-react';
import type { SvgRuntimeState } from '../../types';

interface LibraryStateStripProps {
  onSetAllStates: (state: SvgRuntimeState) => void;
  validationErrors: { id: string; message: string }[];
}

export function LibraryStateStrip({ onSetAllStates, validationErrors }: LibraryStateStripProps) {
  return (
    <div className="px-3.5 py-2.5 border-b border-rock-750 bg-rock-950 space-y-2">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onSetAllStates('active')}
          className="flex-1 h-7 rounded-md bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-600/35 text-[#15803d] dark:text-[#4ade80] text-[10px] font-semibold flex items-center justify-center gap-1 transition"
        >
          <Play className="w-3 h-3" /> Active
        </button>
        <button
          type="button"
          onClick={() => onSetAllStates('off')}
          className="flex-1 h-7 rounded-md bg-rock-925 hover:bg-rock-800 border border-rock-700 text-rock-300 text-[10px] font-semibold flex items-center justify-center gap-1 transition"
        >
          <Pause className="w-3 h-3" /> Pause Off
        </button>
        <button
          type="button"
          onClick={() => onSetAllStates('error')}
          className="flex-1 h-7 rounded-md bg-red-500/10 hover:bg-red-500/20 border border-red-500/35 text-[#b91c1c] dark:text-[#fca5a5] text-[10px] font-semibold flex items-center justify-center gap-1 transition"
        >
          <TriangleAlert className="w-3 h-3" /> Error
        </button>
      </div>

      {validationErrors.length > 0 && (
        <div className="rounded-md bg-red-500/10 border border-red-500/35 px-2.5 py-1.5 text-[10px] text-red-600 space-y-0.5 max-h-16 overflow-y-auto">
          {validationErrors.slice(0, 3).map((e) => (
            <div key={e.id}>• {e.message}</div>
          ))}
        </div>
      )}
    </div>
  );
}
