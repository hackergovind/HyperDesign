import {
  ArrowRight,
  Circle,
  Eraser,
  Highlighter,
  PenTool,
  Redo2,
  Square,
  StickyNote,
  Type,
  Undo2,
} from 'lucide-react';
import { BOARD_COLORS, BRUSH_SIZES, type BoardTool } from './boardTypes';

const TOOL_ITEMS = [
  { id: 'pen' as const, label: 'Pen', icon: PenTool },
  { id: 'highlighter' as const, label: 'Highlighter', icon: Highlighter },
  { id: 'arrow' as const, label: 'Arrow', icon: ArrowRight },
  { id: 'rect' as const, label: 'Rectangle', icon: Square },
  { id: 'circle' as const, label: 'Circle', icon: Circle },
  { id: 'sticky' as const, label: 'Sticky note', icon: StickyNote },
  { id: 'text' as const, label: 'Text', icon: Type },
  { id: 'eraser' as const, label: 'Eraser', icon: Eraser },
];

interface BoardToolbarProps {
  tool: BoardTool;
  onToolChange: (tool: BoardTool) => void;
  size: number;
  onSizeChange: (size: number) => void;
  color: string;
  onColorChange: (color: string) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}

export function BoardToolbar({
  tool,
  onToolChange,
  size,
  onSizeChange,
  color,
  onColorChange,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: BoardToolbarProps) {
  return (
    <div
      data-board-ui="true"
      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex items-start gap-2"
    >
      <div className="flex flex-col gap-2">
        <div className="p-1.5 rounded-2xl bg-white border border-neutral-200 shadow-md flex flex-col gap-1">
          {TOOL_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tool === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToolChange(item.id)}
                className={`h-9 w-9 rounded-xl flex items-center justify-center transition ${
                  active
                    ? 'bg-neutral-900 text-white shadow-sm'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950'
                }`}
                title={item.label}
              >
                <Icon className="w-[17px] h-[17px]" />
              </button>
            );
          })}
        </div>

        <div className="p-1.5 rounded-2xl bg-white border border-neutral-200 shadow-md flex flex-col gap-1">
          <button
            type="button"
            disabled={!canUndo}
            onClick={onUndo}
            className={`h-8 w-9 rounded-xl flex items-center justify-center transition ${
              canUndo
                ? 'text-neutral-700 hover:bg-neutral-100'
                : 'text-neutral-300 cursor-not-allowed'
            }`}
            title="Undo"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!canRedo}
            onClick={onRedo}
            className={`h-8 w-9 rounded-xl flex items-center justify-center transition ${
              canRedo
                ? 'text-neutral-700 hover:bg-neutral-100'
                : 'text-neutral-300 cursor-not-allowed'
            }`}
            title="Redo"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-1.5 rounded-2xl bg-white border border-neutral-200 shadow-md flex flex-col items-center gap-1.5">
        {BRUSH_SIZES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSizeChange(s)}
            className={`h-7 w-7 rounded-full flex items-center justify-center transition ${
              size === s ? 'bg-neutral-200 ring-1 ring-neutral-400' : 'hover:bg-neutral-100'
            }`}
            title={`Brush size ${s}px`}
          >
            <span
              className="rounded-full bg-neutral-800 block"
              style={{ width: s + 2, height: s + 2 }}
            />
          </button>
        ))}

        <div className="w-5 border-t border-neutral-200 my-0.5" />

        {BOARD_COLORS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onColorChange(c)}
            className={`h-6 w-6 rounded-full flex items-center justify-center transition ${
              color === c ? 'ring-2 ring-offset-1 ring-neutral-700 scale-105' : 'hover:scale-105'
            }`}
            title={c}
          >
            <span
              className="h-4 w-4 rounded-full border border-black/15"
              style={{ backgroundColor: c }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
