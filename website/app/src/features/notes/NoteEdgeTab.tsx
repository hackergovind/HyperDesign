import { PenTool } from 'lucide-react';

export function NoteEdgeTab({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      data-testid="note-edge-tab"
      onClick={onOpen}
      className="fixed right-0 top-[calc(50%-56px)] -translate-y-1/2 z-40 py-3 px-2 rounded-l-xl bg-rock-925 hover:bg-rock-800 border border-r-0 border-rock-600 shadow-[0_4px_16px_rgba(0,0,0,0.12)] flex flex-col items-center gap-1.5 text-rock-200 hover:text-rock-0 transition group"
      title="Open Whiteboard Note Board"
    >
      <PenTool className="w-4 h-4 text-rock-200 group-hover:scale-110 transition-transform" />
      <span
        className="text-[11px] font-semibold tracking-wide"
        style={{ writingMode: 'vertical-rl' }}
      >
        Note
      </span>
    </button>
  );
}
