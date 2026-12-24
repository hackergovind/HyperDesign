import { ArrowUpRight, Box, Copy, Layers, MessageSquare, Trash2, User } from 'lucide-react';
import type { ObjectKind } from '../../types';
import type { ContextMenuState } from './canvasTypes';

interface CanvasContextMenuProps {
  menu: NonNullable<ContextMenuState>;
  onClose: () => void;
  onAddAt: (canvasX: number, canvasY: number, kind: ObjectKind) => void;
  onCommentAt: (canvasX: number, canvasY: number) => void;
  onZoomIntoObject: (objectId: string) => void;
  onDuplicateObject: (objectId: string) => void;
  onRemoveFromDiagram: (objectId: string) => void;
  onFlipConnection: (connId: string) => void;
  onDeleteConnection: (connId: string) => void;
}

const ITEM_CLASS = 'w-full px-3 py-1.5 text-left hover:bg-rock-800 flex items-center gap-2';
const DANGER_CLASS =
  'w-full px-3 py-1.5 text-left hover:bg-red-500/15 text-[#b91c1c] dark:text-[#fca5a5] flex items-center gap-2';

export function CanvasContextMenu({
  menu,
  onClose,
  onAddAt,
  onCommentAt,
  onZoomIntoObject,
  onDuplicateObject,
  onRemoveFromDiagram,
  onFlipConnection,
  onDeleteConnection,
}: CanvasContextMenuProps) {
  return (
    <div
      style={{ left: menu.screenX, top: menu.screenY }}
      onMouseDown={(e) => e.stopPropagation()}
      className="fixed z-50 w-52 rounded-xl border border-rock-750 bg-rock-925 shadow-2xl py-1.5 text-xs text-rock-150"
    >
      {menu.type === 'canvas' && (
        <>
          <button
            type="button"
            onClick={() => {
              onAddAt(menu.canvasX, menu.canvasY, 'system');
              onClose();
            }}
            className={ITEM_CLASS}
          >
            <Box className="w-3.5 h-3.5 text-cyan-300" />
            Add System
          </button>
          <button
            type="button"
            onClick={() => {
              onAddAt(menu.canvasX, menu.canvasY, 'person');
              onClose();
            }}
            className={ITEM_CLASS}
          >
            <User className="w-3.5 h-3.5 text-sky-400" />
            Add Person
          </button>
          <button
            type="button"
            onClick={() => {
              onAddAt(menu.canvasX, menu.canvasY, 'group');
              onClose();
            }}
            className={ITEM_CLASS}
          >
            <Layers className="w-3.5 h-3.5 text-rock-300" />
            Add Group
          </button>
          <button
            type="button"
            onClick={() => {
              onCommentAt(menu.canvasX + 100, menu.canvasY + 54);
              onClose();
            }}
            className={ITEM_CLASS}
          >
            <MessageSquare className="w-3.5 h-3.5 text-cyan-300" />
            Add Comment here
          </button>
        </>
      )}

      {menu.type === 'node' && (
        <>
          <button
            type="button"
            onClick={() => {
              onZoomIntoObject(menu.objectId);
              onClose();
            }}
            className={ITEM_CLASS}
          >
            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300" />
            Zoom into object
          </button>
          <button
            type="button"
            onClick={() => {
              onDuplicateObject(menu.objectId);
              onClose();
            }}
            className={ITEM_CLASS}
          >
            <Copy className="w-3.5 h-3.5 text-rock-300" />
            Duplicate object
          </button>
          <div className="my-1 border-t border-rock-800" />
          <button
            type="button"
            onClick={() => {
              onRemoveFromDiagram(menu.objectId);
              onClose();
            }}
            className={DANGER_CLASS}
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove from diagram
          </button>
        </>
      )}

      {menu.type === 'connection' && (
        <>
          <button
            type="button"
            onClick={() => {
              onFlipConnection(menu.connId);
              onClose();
            }}
            className={ITEM_CLASS}
          >
            Flip direction
          </button>
          <button
            type="button"
            onClick={() => {
              onDeleteConnection(menu.connId);
              onClose();
            }}
            className={DANGER_CLASS}
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete connection
          </button>
        </>
      )}
    </div>
  );
}
