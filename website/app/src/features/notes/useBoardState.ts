import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import {
  BOARD_STORAGE_KEY,
  BOARD_THEME_KEY,
  type BoardSnapshot,
  type DrawElement,
  type StickyDrag,
} from './boardTypes';

function loadBoard(): BoardSnapshot {
  try {
    const raw = localStorage.getItem(BOARD_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.elements)) return parsed;
    }
  } catch {
    // ignore
  }
  return { elements: [], stickies: [], texts: [] };
}

function loadBoardDark(): boolean {
  try {
    return localStorage.getItem(BOARD_THEME_KEY) === 'dark';
  } catch {
    return false;
  }
}

export interface BoardState {
  data: BoardSnapshot;
  setData: Dispatch<SetStateAction<BoardSnapshot>>;
  commit: (next: BoardSnapshot) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  drawingEl: DrawElement | null;
  setDrawingEl: Dispatch<SetStateAction<DrawElement | null>>;
  draggingSticky: StickyDrag | null;
  setDraggingSticky: Dispatch<SetStateAction<StickyDrag | null>>;
  boardDark: boolean;
  setBoardDark: Dispatch<SetStateAction<boolean>>;
  expanded: boolean;
  setExpanded: Dispatch<SetStateAction<boolean>>;
  boardZoom: number;
  setBoardZoom: Dispatch<SetStateAction<number>>;
}

export function useBoardState(): BoardState {
  const [data, setData] = useState<BoardSnapshot>(loadBoard);
  const [undoStack, setUndoStack] = useState<BoardSnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<BoardSnapshot[]>([]);
  const [drawingEl, setDrawingEl] = useState<DrawElement | null>(null);
  const [draggingSticky, setDraggingSticky] = useState<StickyDrag | null>(null);
  const [boardDark, setBoardDark] = useState<boolean>(loadBoardDark);
  const [expanded, setExpanded] = useState(false);
  const [boardZoom, setBoardZoom] = useState(1);

  useEffect(() => {
    try {
      localStorage.setItem(BOARD_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore quota
    }
  }, [data]);

  useEffect(() => {
    try {
      localStorage.setItem(BOARD_THEME_KEY, boardDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [boardDark]);

  const commit = (next: BoardSnapshot) => {
    setUndoStack((u) => [...u.slice(-24), data]);
    setRedoStack([]);
    setData(next);
  };

  const undo = () => {
    if (undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1];
    setUndoStack((u) => u.slice(0, -1));
    setRedoStack((r) => [...r, data]);
    setData(prev);
  };

  const redo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((r) => r.slice(0, -1));
    setUndoStack((u) => [...u, data]);
    setData(next);
  };

  return {
    data,
    setData,
    commit,
    undo,
    redo,
    canUndo: undoStack.length > 0,
    canRedo: redoStack.length > 0,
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
  };
}
