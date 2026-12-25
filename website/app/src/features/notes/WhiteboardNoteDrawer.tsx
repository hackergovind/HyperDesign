import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  BOARD_COLORS,
  BRUSH_SIZES,
  STICKY_COLORS,
  type BoardTool,
  type StickyItem,
} from './boardTypes';
import { drawElementOnCtx, exportBoardPng } from './boardDrawing';
import { useBoardState } from './useBoardState';
import { NoteEdgeTab } from './NoteEdgeTab';
import { StickyNoteCard } from './StickyNoteCard';
import { TextNoteItem } from './TextNoteItem';
import { BoardHeaderPill } from './BoardHeaderPill';
import { BoardControlsPill } from './BoardControlsPill';
import { BoardToolbar } from './BoardToolbar';
import { BoardZoomPill } from './BoardZoomPill';

interface WhiteboardNoteDrawerProps {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export function WhiteboardNoteDrawer({ open, onOpen, onClose }: WhiteboardNoteDrawerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);

  const {
    data,
    setData,
    commit,
    undo,
    redo,
    canUndo,
    canRedo,
    drawingEl,
    setDrawingEl,
    draggingSticky,
    setDraggingSticky,
    boardDark,
    setBoardDark,
    expanded,
    setExpanded,
    boardZoom,
    setBoardZoom,
  } = useBoardState();

  const [tool, setTool] = useState<BoardTool>('pen');
  const [color, setColor] = useState<string>(BOARD_COLORS[0]);
  const [size, setSize] = useState<number>(BRUSH_SIZES[1]);

  // Render all canvas strokes cleanly with DPR scaling
  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    const surface = surfaceRef.current;
    if (!canvas || !surface) return;

    const render = () => {
      const rect = surface.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr * boardZoom, 0, 0, dpr * boardZoom, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const el of data.elements) {
        drawElementOnCtx(ctx, el);
      }
      if (drawingEl) {
        drawElementOnCtx(ctx, drawingEl);
      }
    };

    render();
    window.addEventListener('resize', render);
    return () => window.removeEventListener('resize', render);
  }, [open, expanded, data.elements, drawingEl, boardZoom]);

  const toBoardPoint = (clientX: number, clientY: number) => {
    const rect = surfaceRef.current?.getBoundingClientRect();
    if (!rect) return { x: clientX, y: clientY };
    return {
      x: (clientX - rect.left) / boardZoom,
      y: (clientY - rect.top) / boardZoom,
    };
  };

  const handleExportPng = () => {
    const canvas = canvasRef.current;
    if (canvas) exportBoardPng(canvas);
  };

  const handleClear = () => {
    if (data.elements.length === 0 && data.stickies.length === 0 && data.texts.length === 0) return;
    commit({ elements: [], stickies: [], texts: [] });
  };

  const handleStartStickyDrag = (e: PointerEvent, stk: StickyItem) => {
    e.stopPropagation();
    setDraggingSticky({
      id: stk.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: stk.x,
      origY: stk.y,
    });
  };

  const handleStickyTextChange = (id: string, text: string) => {
    setData((prev) => ({
      ...prev,
      stickies: prev.stickies.map((s) => (s.id === id ? { ...s, text } : s)),
    }));
  };

  const handleDeleteSticky = (id: string) => {
    commit({ ...data, stickies: data.stickies.filter((s) => s.id !== id) });
  };

  const handleTextChange = (id: string, text: string) => {
    setData((prev) => ({
      ...prev,
      texts: prev.texts.map((item) => (item.id === id ? { ...item, text } : item)),
    }));
  };

  const handleDeleteText = (id: string) => {
    commit({ ...data, texts: data.texts.filter((item) => item.id !== id) });
  };

  if (!open) {
    return <NoteEdgeTab onOpen={onOpen} />;
  }

  return (
    <section
      data-testid="whiteboard-note-drawer"
      className={`fixed right-0 top-14 bottom-0 z-40 border-l border-neutral-300 bg-[#f8f9fa] shadow-[-10px_0_32px_rgba(0,0,0,0.12)] flex flex-col overflow-hidden transition-[width] duration-200 ${
        expanded ? 'w-[calc(100vw-48px)] sm:w-[calc(100vw-56px)]' : 'w-[calc(100vw-48px)] sm:w-[calc(100vw-56px)] md:w-1/2 md:min-w-[400px]'
      }`}
    >
      {/* Miro-style Dual-Weight Light Square Grid Surface */}
      <div
        ref={surfaceRef}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('[data-board-ui="true"]')) return;
          const pt = toBoardPoint(e.clientX, e.clientY);

          if (tool === 'sticky') {
            const nextColor = STICKY_COLORS[data.stickies.length % STICKY_COLORS.length];
            commit({
              ...data,
              stickies: [
                ...data.stickies,
                {
                  id: `stk-${Date.now()}`,
                  x: Math.max(88, Math.round(pt.x - 80)),
                  y: Math.max(64, Math.round(pt.y - 50)),
                  text: '',
                  color: nextColor,
                },
              ],
            });
            setTool('pen');
            return;
          }

          if (tool === 'text') {
            commit({
              ...data,
              texts: [
                ...data.texts,
                {
                  id: `txt-${Date.now()}`,
                  x: Math.round(pt.x),
                  y: Math.round(pt.y),
                  text: 'Note...',
                  color,
                },
              ],
            });
            setTool('pen');
            return;
          }

          setDrawingEl({
            id: `el-${Date.now()}`,
            tool,
            color,
            size,
            points: [pt],
          });
        }}
        onPointerMove={(e) => {
          if (draggingSticky) {
            const dx = (e.clientX - draggingSticky.startX) / boardZoom;
            const dy = (e.clientY - draggingSticky.startY) / boardZoom;
            setData((prev) => ({
              ...prev,
              stickies: prev.stickies.map((s) =>
                s.id === draggingSticky.id
                  ? {
                      ...s,
                      x: Math.round(draggingSticky.origX + dx),
                      y: Math.round(draggingSticky.origY + dy),
                    }
                  : s
              ),
            }));
            return;
          }

          if (!drawingEl) return;
          const pt = toBoardPoint(e.clientX, e.clientY);
          if (
            drawingEl.tool === 'pen' ||
            drawingEl.tool === 'highlighter' ||
            drawingEl.tool === 'eraser'
          ) {
            setDrawingEl({ ...drawingEl, points: [...drawingEl.points, pt] });
          } else {
            setDrawingEl({ ...drawingEl, points: [drawingEl.points[0], pt] });
          }
        }}
        onPointerUp={() => {
          setDraggingSticky(null);
          if (!drawingEl) return;
          commit({ ...data, elements: [...data.elements, drawingEl] });
          setDrawingEl(null);
        }}
        onPointerLeave={() => {
          setDraggingSticky(null);
          if (!drawingEl) return;
          commit({ ...data, elements: [...data.elements, drawingEl] });
          setDrawingEl(null);
        }}
        className={`relative w-full h-full overflow-hidden touch-none ${
          tool === 'text' ? 'cursor-text' : tool === 'sticky' ? 'cursor-copy' : 'cursor-crosshair'
        }`}
        style={{
          backgroundColor: boardDark ? '#18181b' : '#f8f9fa',
          backgroundImage: boardDark
            ? `
              linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
            `
            : `
              linear-gradient(to right, rgba(0,0,0,0.045) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0,0,0,0.045) 1px, transparent 1px),
              linear-gradient(to right, rgba(0,0,0,0.085) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0,0,0,0.085) 1px, transparent 1px)
            `,
          backgroundSize: `${24 * boardZoom}px ${24 * boardZoom}px, ${24 * boardZoom}px ${24 * boardZoom}px, ${120 * boardZoom}px ${120 * boardZoom}px, ${120 * boardZoom}px ${120 * boardZoom}px`,
        }}
      >
        {/* Crisp Drawing Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Sticky Notes Layer */}
        {data.stickies.map((stk) => (
          <StickyNoteCard
            key={stk.id}
            sticky={stk}
            boardZoom={boardZoom}
            onStartDrag={handleStartStickyDrag}
            onTextChange={handleStickyTextChange}
            onDelete={handleDeleteSticky}
          />
        ))}

        {/* Inline Text Notes Layer */}
        {data.texts.map((t) => (
          <TextNoteItem
            key={t.id}
            item={t}
            boardZoom={boardZoom}
            onTextChange={handleTextChange}
            onDelete={handleDeleteText}
          />
        ))}

        <BoardHeaderPill boardDark={boardDark} onExportPng={handleExportPng} />

        <BoardControlsPill
          boardDark={boardDark}
          expanded={expanded}
          onToggleTheme={() => setBoardDark((v) => !v)}
          onClear={handleClear}
          onToggleExpanded={() => setExpanded((v) => !v)}
          onClose={onClose}
        />

        <BoardToolbar
          tool={tool}
          onToolChange={setTool}
          size={size}
          onSizeChange={setSize}
          color={color}
          onColorChange={setColor}
          canUndo={canUndo}
          canRedo={canRedo}
          onUndo={undo}
          onRedo={redo}
        />

        <BoardZoomPill
          zoom={boardZoom}
          onZoomOut={() => setBoardZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(1))))}
          onZoomReset={() => setBoardZoom(1)}
          onZoomIn={() => setBoardZoom((z) => Math.min(2, Number((z + 0.1).toFixed(1))))}
        />
      </div>
    </section>
  );
}
