import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { INITIAL_LANDSCAPE } from '../../data/catalog';
import { createHistoryEntry } from '../../lib/factories';
import { userScopedKey } from '../../lib/account';
import { fetchAccountState, saveAccountState, type StoredState } from '../../lib/accountState';
import type { LandscapeState } from '../../types';

export const LANDSCAPE_STORAGE_KEY = 'icepanel-clone-landscape-v2';

export interface HistoryLog {
  action: string;
  target: string;
}

const isLandscape = (v: any): v is LandscapeState =>
  !!v && Array.isArray(v.diagrams) && v.diagrams.length > 0;

function loadLocalLandscape(): StoredState<LandscapeState> | null {
  try {
    const saved = localStorage.getItem(userScopedKey(LANDSCAPE_STORAGE_KEY));
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed.at === 'number' && isLandscape(parsed.v)) return parsed;
    }
  } catch {
    // ignore invalid storage
  }
  return null;
}

export interface LandscapeStore {
  landscape: LandscapeState;
  setLandscape: Dispatch<SetStateAction<LandscapeState>>;
  commit: (updater: (state: LandscapeState) => LandscapeState, log?: HistoryLog) => void;
  replaceWithUndo: (next: LandscapeState) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export function useLandscapeStore(): LandscapeStore {
  const [landscape, setLandscape] = useState<LandscapeState>(() => loadLocalLandscape()?.v ?? INITIAL_LANDSCAPE);
  const [undoStack, setUndoStack] = useState<LandscapeState[]>([]);
  const [redoStack, setRedoStack] = useState<LandscapeState[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const atRef = useRef(0);
  const saveTimer = useRef<number | undefined>(undefined);
  const pending = useRef<{ v: LandscapeState; at: number } | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const remote = (await fetchAccountState()).landscape as StoredState<LandscapeState> | undefined;
      if (cancelled) return;
      const local = loadLocalLandscape();
      const localAt = local?.at ?? 0;
      const remoteAt = remote && typeof remote.at === 'number' ? remote.at : 0;
      if (remote && remoteAt > localAt && isLandscape(remote.v)) {
        atRef.current = remoteAt;
        setLandscape(remote.v);
        try {
          localStorage.setItem(userScopedKey(LANDSCAPE_STORAGE_KEY), JSON.stringify({ at: remoteAt, v: remote.v }));
        } catch {
          // ignore quota
        }
      } else {
        atRef.current = localAt;
        if (local && localAt > remoteAt) saveAccountState('landscape', local.v, localAt);
      }
      setHydrated(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const at = Math.max(Date.now(), atRef.current + 1);
    atRef.current = at;
    try {
      localStorage.setItem(userScopedKey(LANDSCAPE_STORAGE_KEY), JSON.stringify({ at, v: landscape }));
    } catch {
      // ignore quota
    }
    pending.current = { v: landscape, at };
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      pending.current = null;
      saveAccountState('landscape', landscape, at);
    }, 700);
  }, [landscape, hydrated]);

  useEffect(
    () => () => {
      window.clearTimeout(saveTimer.current);
      if (pending.current) saveAccountState('landscape', pending.current.v, pending.current.at);
    },
    []
  );

  const commit = (updater: (state: LandscapeState) => LandscapeState, log?: HistoryLog) => {
    setUndoStack((u) => [...u.slice(-24), landscape]);
    setRedoStack([]);
    setLandscape((prev) => {
      const next = updater(prev);
      if (!log) return next;
      return {
        ...next,
        history: [createHistoryEntry(log.action, log.target), ...next.history.slice(0, 49)],
      };
    });
  };

  const replaceWithUndo = (next: LandscapeState) => {
    setUndoStack((u) => [...u.slice(-24), landscape]);
    setRedoStack([]);
    setLandscape(next);
  };

  const undo = () => {
    if (undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1];
    setUndoStack((u) => u.slice(0, -1));
    setRedoStack((r) => [...r, landscape]);
    setLandscape(prev);
  };

  const redo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((r) => r.slice(0, -1));
    setUndoStack((u) => [...u, landscape]);
    setLandscape(next);
  };

  return {
    landscape,
    setLandscape,
    commit,
    replaceWithUndo,
    undo,
    redo,
    canUndo: undoStack.length > 0,
    canRedo: redoStack.length > 0,
  };
}
