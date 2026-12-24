import type { PointerEvent } from 'react';
import { X } from 'lucide-react';
import type { StickyItem } from './boardTypes';

interface StickyNoteCardProps {
  sticky: StickyItem;
  boardZoom: number;
  onStartDrag: (e: PointerEvent, sticky: StickyItem) => void;
  onTextChange: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export function StickyNoteCard({
  sticky: stk,
  boardZoom,
  onStartDrag,
  onTextChange,
  onDelete,
}: StickyNoteCardProps) {
  return (
    <div
      data-board-ui="true"
      style={{
        left: stk.x * boardZoom,
        top: stk.y * boardZoom,
        backgroundColor: stk.color,
      }}
      className="absolute w-44 min-h-[120px] rounded-md shadow-[0_4px_14px_rgba(0,0,0,0.12)] border border-black/10 p-2.5 flex flex-col gap-1 z-10"
    >
      <div
        onPointerDown={(e) => onStartDrag(e, stk)}
        className="flex items-center justify-between cursor-grab active:cursor-grabbing text-[10px] text-neutral-600/80 select-none"
      >
        <span>Drag</span>
        <button
          type="button"
          onClick={() => onDelete(stk.id)}
          className="hover:text-red-600"
          title="Delete sticky"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
      <textarea
        value={stk.text}
        onChange={(e) => onTextChange(stk.id, e.target.value)}
        placeholder="Write note..."
        rows={4}
        className="w-full flex-1 bg-transparent resize-none text-xs text-neutral-800 placeholder:text-neutral-500 focus:outline-none leading-relaxed"
      />
    </div>
  );
}
