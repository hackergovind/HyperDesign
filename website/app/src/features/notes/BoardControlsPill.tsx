import { Maximize2, Minimize2, Moon, Sun, Trash2, X } from 'lucide-react';

interface BoardControlsPillProps {
  boardDark: boolean;
  expanded: boolean;
  onToggleTheme: () => void;
  onClear: () => void;
  onToggleExpanded: () => void;
  onClose: () => void;
}

export function BoardControlsPill({
  boardDark,
  expanded,
  onToggleTheme,
  onClear,
  onToggleExpanded,
  onClose,
}: BoardControlsPillProps) {
  return (
    <div
      data-board-ui="true"
      className={`absolute right-3 top-3 z-20 h-10 px-2 rounded-xl border shadow-sm flex items-center gap-1 ${
        boardDark ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-neutral-200'
      }`}
    >
      <button
        type="button"
        data-testid="whiteboard-theme-toggle"
        onClick={onToggleTheme}
        className={`h-7 w-7 rounded-lg flex items-center justify-center transition ${
          boardDark
            ? 'hover:bg-zinc-700 text-[#e1ff00]'
            : 'hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900'
        }`}
        title={boardDark ? 'Whiteboard Light Mode' : 'Whiteboard Dark Mode'}
      >
        {boardDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
      </button>

      <button
        type="button"
        onClick={onClear}
        className={`h-7 px-2 rounded-lg text-[11px] font-medium flex items-center gap-1 transition ${
          boardDark
            ? 'hover:bg-red-500/20 text-zinc-300 hover:text-red-400'
            : 'hover:bg-red-50 text-neutral-500 hover:text-red-600'
        }`}
        title="Clear board"
      >
        <Trash2 className="w-3.5 h-3.5" />
        <span>Clear</span>
      </button>

      <button
        type="button"
        onClick={onToggleExpanded}
        className={`h-7 w-7 rounded-lg flex items-center justify-center transition ${
          boardDark
            ? 'hover:bg-zinc-700 text-zinc-300 hover:text-white'
            : 'hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900'
        }`}
        title={expanded ? 'Restore half-screen' : 'Expand full width'}
      >
        {expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
      </button>

      <div className={`h-5 border-r mx-0.5 ${boardDark ? 'border-zinc-700' : 'border-neutral-200'}`} />

      <button
        type="button"
        onClick={onClose}
        className={`h-7 px-2.5 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition ${
          boardDark
            ? 'bg-zinc-100 hover:bg-white text-zinc-900'
            : 'bg-neutral-900 hover:bg-neutral-800 text-white'
        }`}
        title="Close Note Board"
      >
        <X className="w-3.5 h-3.5" />
        <span>Close</span>
      </button>
    </div>
  );
}
