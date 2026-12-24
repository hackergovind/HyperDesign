import { useEffect, useRef, useState } from 'react';
import type { Point } from './canvasTypes';
import type {
  ConnectingFrom,
  ContextMenuState,
  DragNode,
  DragPan,
  ResizeNode,
} from './canvasTypes';

interface CanvasInteractionDeps {
  pan: Point;
  zoom: number;
  onPanChange: (pan: Point) => void;
  onMovePlacement: (objectId: string, x: number, y: number) => void;
  onResizePlacement: (objectId: string, width: number, height: number) => void;
  onCreateConnection: (sourceId: string, targetId: string) => void;
}

export function useCanvasInteractions({
  pan,
  zoom,
  onPanChange,
  onMovePlacement,
  onResizePlacement,
  onCreateConnection,
}: CanvasInteractionDeps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [draggingPan, setDraggingPan] = useState<DragPan | null>(null);
  const [draggingNode, setDraggingNode] = useState<DragNode | null>(null);
  const [resizingNode, setResizingNode] = useState<ResizeNode | null>(null);
  const [connectingFrom, setConnectingFrom] = useState<ConnectingFrom | null>(null);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>(null);

  const toCanvasCoords = (clientX: number, clientY: number): Point => {
    const rect = containerRef.current?.getBoundingClientRect();
    return {
      x: ((rect ? clientX - rect.left : clientX) - pan.x) / zoom,
      y: ((rect ? clientY - rect.top : clientY) - pan.y) / zoom,
    };
  };

  // Global window listeners so dragging/resizing/panning/connecting stay smooth even at high speed
  // and never get stuck if the cursor leaves the canvas before releasing.
  const latestRef = useRef({
    pan,
    zoom,
    draggingPan,
    draggingNode,
    resizingNode,
    connectingFrom,
    onPanChange,
    onMovePlacement,
    onResizePlacement,
    onCreateConnection,
  });
  latestRef.current = {
    pan,
    zoom,
    draggingPan,
    draggingNode,
    resizingNode,
    connectingFrom,
    onPanChange,
    onMovePlacement,
    onResizePlacement,
    onCreateConnection,
  };

  const isInteracting = Boolean(draggingPan || draggingNode || resizingNode || connectingFrom);
  useEffect(() => {
    if (!isInteracting) return;

    const handleMove = (e: MouseEvent) => {
      const s = latestRef.current;
      if (s.resizingNode) {
        const dx = (e.clientX - s.resizingNode.startX) / s.zoom;
        const dy = (e.clientY - s.resizingNode.startY) / s.zoom;
        s.onResizePlacement(
          s.resizingNode.id,
          Math.max(120, Math.round(s.resizingNode.origW + dx)),
          Math.max(96, Math.round(s.resizingNode.origH + dy))
        );
        return;
      }
      if (s.draggingNode) {
        const dx = (e.clientX - s.draggingNode.startX) / s.zoom;
        const dy = (e.clientY - s.draggingNode.startY) / s.zoom;
        s.onMovePlacement(
          s.draggingNode.id,
          Math.round(s.draggingNode.origX + dx),
          Math.round(s.draggingNode.origY + dy)
        );
        return;
      }
      if (s.connectingFrom) {
        const rect = containerRef.current?.getBoundingClientRect();
        const x = ((rect ? e.clientX - rect.left : e.clientX) - s.pan.x) / s.zoom;
        const y = ((rect ? e.clientY - rect.top : e.clientY) - s.pan.y) / s.zoom;
        setConnectingFrom((prev) => (prev ? { ...prev, mouseX: x, mouseY: y } : null));
        return;
      }
      if (s.draggingPan) {
        s.onPanChange({
          x: s.draggingPan.origX + (e.clientX - s.draggingPan.startX),
          y: s.draggingPan.origY + (e.clientY - s.draggingPan.startY),
        });
      }
    };

    const handleUp = (e: MouseEvent) => {
      const s = latestRef.current;
      if (s.connectingFrom) {
        const hit = document
          .elementFromPoint(e.clientX, e.clientY)
          ?.closest('[data-node-id]') as HTMLElement | null;
        const targetId = hit?.getAttribute('data-node-id');
        if (targetId && targetId !== s.connectingFrom.sourceId) {
          s.onCreateConnection(s.connectingFrom.sourceId, targetId);
        }
      }
      setDraggingPan(null);
      setDraggingNode(null);
      setResizingNode(null);
      setConnectingFrom(null);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [isInteracting]);

  return {
    containerRef,
    draggingPan,
    setDraggingPan,
    draggingNode,
    setDraggingNode,
    resizingNode,
    setResizingNode,
    connectingFrom,
    setConnectingFrom,
    contextMenu,
    setContextMenu,
    toCanvasCoords,
  };
}
