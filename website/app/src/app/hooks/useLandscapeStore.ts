import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import { INITIAL_LANDSCAPE } from '../../data/catalog';
import { createHistoryEntry } from '../../lib/factories';
import type { LandscapeState } from '../../types';

export const LANDSCAPE_STORAGE_KEY = 'icepanel-clone-landscape-v2';

export interface HistoryLog {
  action: string;
  target: string;
}

function loadInitialLandscape(): LandscapeState {
  try {
    const saved = localStorage.getItem(LANDSCAPE_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.diagrams) && parsed.diagrams.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore invalid storage
  }
  return INITIAL_LANDSCAPE;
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
  const [landscape, setLandscape] = useState<LandscapeState>(loadInitialLandscape);
  const [undoStack, setUndoStack] = useState<LandscapeState[]>([]);
  const [redoStack, setRedoStack] = useState<LandscapeState[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(LANDSCAPE_STORAGE_KEY, JSON.stringify(landscape));
    } catch {
      // ignore quota
    }
  }, [landscape]);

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
