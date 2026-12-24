import { X } from 'lucide-react';
import type { TextItem } from './boardTypes';

interface TextNoteItemProps {
  item: TextItem;
  boardZoom: number;
  onTextChange: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export function TextNoteItem({ item, boardZoom, onTextChange, onDelete }: TextNoteItemProps) {
  return (
    <div
      data-board-ui="true"
      style={{ left: item.x * boardZoom, top: item.y * boardZoom }}
      className="absolute z-10 group flex items-start gap-1"
    >
      <input
        value={item.text}
        onChange={(e) => onTextChange(item.id, e.target.value)}
        style={{ color: item.color }}
        className="bg-transparent border border-transparent focus:border-neutral-300 focus:bg-white/80 rounded px-1.5 py-0.5 text-sm font-medium focus:outline-none min-w-[80px]"
      />
      <button
        type="button"
        onClick={() => onDelete(item.id)}
        className="opacity-0 group-hover:opacity-100 h-5 w-5 rounded bg-white border border-neutral-200 flex items-center justify-center text-neutral-400 hover:text-red-500"
        title="Delete text"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  );
}
