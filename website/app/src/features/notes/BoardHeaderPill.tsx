import { Download } from 'lucide-react';

export function BoardHeaderPill({ boardDark, onExportPng }: { boardDark: boolean; onExportPng: () => void }) {
  return (
    <div
      data-board-ui="true"
      className={`absolute left-3 top-3 z-20 h-10 px-3 rounded-xl border shadow-sm flex items-center gap-2.5 ${
        boardDark
          ? 'bg-zinc-800 border-zinc-700 text-zinc-100'
          : 'bg-white border-neutral-200 text-neutral-900'
      }`}
    >
      <div className="leading-tight">
        <div className={`text-xs font-bold ${boardDark ? 'text-zinc-100' : 'text-neutral-900'}`}>
          Whiteboard
        </div>
        <div className={`text-[9px] -mt-0.5 ${boardDark ? 'text-zinc-400' : 'text-neutral-400'}`}>
          System Design Notes
        </div>
      </div>
      <div className={`h-5 border-r ${boardDark ? 'border-zinc-700' : 'border-neutral-200'}`} />
      <button
        type="button"
        onClick={onExportPng}
        className={`h-7 w-7 rounded-lg flex items-center justify-center transition ${
          boardDark
            ? 'hover:bg-zinc-700 text-zinc-300 hover:text-white'
            : 'hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900'
        }`}
        title="Download board as PNG"
      >
        <Download className="w-4 h-4" />
      </button>
    </div>
  );
}
