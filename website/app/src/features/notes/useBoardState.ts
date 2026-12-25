import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { isSignedIn, userScopedKey } from '../../lib/account';
import { fetchAccountState, saveAccountState, type StoredState } from '../../lib/accountState';
import {
  BOARD_STORAGE_KEY,
  BOARD_THEME_KEY,
  type BoardSnapshot,
  type DrawElement,
  type StickyDrag,
} from './boardTypes';

const isBoard = (v: any): v is BoardSnapshot => !!v && Array.isArray(v.elements);

function loadLocalBoard(): StoredState<BoardSnapshot> | null {
  if (!isSignedIn()) return null;
  try {
    const raw = localStorage.getItem(userScopedKey(BOARD_STORAGE_KEY));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.at === 'number' && isBoard(parsed.v)) return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

function loadBoardDark(): boolean {
  try {
    return localStorage.getItem(userScopedKey(BOARD_THEME_KEY)) === 'dark';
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
  const [data, setData] = useState<BoardSnapshot>(() => loadLocalBoard()?.v ?? { elements: [], stickies: [], texts: [] });
  const [undoStack, setUndoStack] = useState<BoardSnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<BoardSnapshot[]>([]);
  const [drawingEl, setDrawingEl] = useState<DrawElement | null>(null);
  const [draggingSticky, setDraggingSticky] = useState<StickyDrag | null>(null);
  const [boardDark, setBoardDark] = useState<boolean>(loadBoardDark);
  const [expanded, setExpanded] = useState(false);
  const [boardZoom, setBoardZoom] = useState(1);
  const [hydrated, setHydrated] = useState(false);
  const atRef = useRef(0);
  const saveTimer = useRef<number | undefined>(undefined);
  const pending = useRef<{ v: BoardSnapshot; at: number } | null>(null);

  useEffect(() => {
    if (!isSignedIn()) {
      setHydrated(true);
      return;
    }
    let cancelled = false;
    (async () => {
      const remote = (await fetchAccountState()).board as StoredState<BoardSnapshot> | undefined;
      if (cancelled) return;
      const local = loadLocalBoard();
      const localAt = local?.at ?? 0;
      const remoteAt = remote && typeof remote.at === 'number' ? remote.at : 0;
      if (remote && remoteAt > localAt && isBoard(remote.v)) {
        atRef.current = remoteAt;
        setData(remote.v);
        try {
          localStorage.setItem(userScopedKey(BOARD_STORAGE_KEY), JSON.stringify({ at: remoteAt, v: remote.v }));
        } catch {
          // ignore quota
        }
      } else {
        atRef.current = localAt;
        if (local && localAt > remoteAt) saveAccountState('board', local.v, localAt);
      }
      setHydrated(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated || !isSignedIn()) return;
    const at = Math.max(Date.now(), atRef.current + 1);
    atRef.current = at;
    try {
      localStorage.setItem(userScopedKey(BOARD_STORAGE_KEY), JSON.stringify({ at, v: data }));
    } catch {
      // ignore quota
    }
    pending.current = { v: data, at };
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      pending.current = null;
      saveAccountState('board', data, at);
    }, 700);
  }, [data, hydrated]);

  useEffect(
    () => () => {
      window.clearTimeout(saveTimer.current);
      if (pending.current && isSignedIn()) saveAccountState('board', pending.current.v, pending.current.at);
    },
    []
  );

  useEffect(() => {
    try {
      localStorage.setItem(userScopedKey(BOARD_THEME_KEY), boardDark ? 'dark' : 'light');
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
