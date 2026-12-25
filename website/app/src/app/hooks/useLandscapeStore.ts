import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { INITIAL_LANDSCAPE } from '../../data/catalog';
import { createHistoryEntry } from '../../lib/factories';
import {
  consumePendingSave,
  isSignedIn,
  PENDING_LANDSCAPE_KEY,
  userScopedKey,
} from '../../lib/account';
import { fetchAccountState, saveAccountState, type StoredState } from '../../lib/accountState';
import type { LandscapeState } from '../../types';

export const LANDSCAPE_STORAGE_KEY = 'icepanel-clone-landscape-v2';

export type SaveStatus = 'guest' | 'idle' | 'saving' | 'saved' | 'error';

export interface HistoryLog {
  action: string;
  target: string;
}

export interface SaveNowResult {
  ok: boolean;
  unauthorized?: boolean;
}

const isLandscape = (v: any): v is LandscapeState =>
  !!v && Array.isArray(v.diagrams) && v.diagrams.length > 0;

function loadLocalLandscape(): StoredState<LandscapeState> | null {
  if (!isSignedIn()) return null;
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

function writeLocalLandscape(v: LandscapeState, at: number) {
  if (!isSignedIn()) return;
  try {
    localStorage.setItem(userScopedKey(LANDSCAPE_STORAGE_KEY), JSON.stringify({ at, v }));
  } catch {
    // ignore quota
  }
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
  saveStatus: SaveStatus;
  saveNow: () => Promise<SaveNowResult>;
  pendingRestored: boolean;
  clearPendingRestored: () => void;
}

export function useLandscapeStore(): LandscapeStore {
  const [signedIn] = useState<boolean>(() => isSignedIn());
  const pendingImportRef = useRef<StoredState<LandscapeState> | null>(null);
  const pendingReadRef = useRef(false);
  if (!pendingReadRef.current) {
    pendingReadRef.current = true;
    if (signedIn) {
      const raw = consumePendingSave<LandscapeState>(PENDING_LANDSCAPE_KEY);
      if (raw && isLandscape(raw.v)) pendingImportRef.current = raw;
    }
  }

  const [landscape, setLandscape] = useState<LandscapeState>(
    () => pendingImportRef.current?.v ?? loadLocalLandscape()?.v ?? INITIAL_LANDSCAPE
  );
  const [undoStack, setUndoStack] = useState<LandscapeState[]>([]);
  const [redoStack, setRedoStack] = useState<LandscapeState[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>(() => (signedIn ? 'idle' : 'guest'));
  const [pendingRestored, setPendingRestored] = useState(false);
  const atRef = useRef(0);
  const saveTimer = useRef<number | undefined>(undefined);
  const pending = useRef<{ v: LandscapeState; at: number } | null>(null);
  const landscapeRef = useRef(landscape);
  landscapeRef.current = landscape;

  useEffect(() => {
    if (!isSignedIn()) {
      setSaveStatus('guest');
      setHydrated(true);
      return;
    }
    let cancelled = false;
    (async () => {
      const remote = (await fetchAccountState()).landscape as StoredState<LandscapeState> | undefined;
      if (cancelled) return;
      const remoteAt = remote && typeof remote.at === 'number' ? remote.at : 0;

      // If user just signed in from the "Sign in to save" flow, persist their pending diagram immediately
      if (pendingImportRef.current) {
        const imported = pendingImportRef.current;
        const at = Math.max(Date.now(), remoteAt + 1);
        atRef.current = at;
        setLandscape(imported.v);
        writeLocalLandscape(imported.v, at);
        setSaveStatus('saving');
        const result = await saveAccountState('landscape', imported.v, at);
        if (cancelled) return;
        pendingImportRef.current = null;
        if (result.ok) {
          setSaveStatus('saved');
          setPendingRestored(true);
        } else {
          setSaveStatus(result.unauthorized ? 'guest' : 'error');
        }
        setHydrated(true);
        return;
      }

      const local = loadLocalLandscape();
      const localAt = local?.at ?? 0;
      if (remote && remoteAt > localAt && isLandscape(remote.v)) {
        atRef.current = remoteAt;
        setLandscape(remote.v);
        writeLocalLandscape(remote.v, remoteAt);
        setSaveStatus('saved');
      } else {
        atRef.current = localAt;
        if (local && localAt > remoteAt) {
          const result = await saveAccountState('landscape', local.v, localAt);
          if (!cancelled) setSaveStatus(result.ok ? 'saved' : result.unauthorized ? 'guest' : 'error');
        }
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
    writeLocalLandscape(landscape, at);
    pending.current = { v: landscape, at };
    setSaveStatus('saving');
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(async () => {
      pending.current = null;
      const result = await saveAccountState('landscape', landscape, at);
      setSaveStatus(result.ok ? 'saved' : result.unauthorized ? 'guest' : 'error');
    }, 700);
  }, [landscape, hydrated]);

  useEffect(
    () => () => {
      window.clearTimeout(saveTimer.current);
      if (pending.current && isSignedIn()) {
        saveAccountState('landscape', pending.current.v, pending.current.at);
      }
    },
    []
  );

  const saveNow = async (): Promise<SaveNowResult> => {
    if (!isSignedIn()) {
      setSaveStatus('guest');
      return { ok: false, unauthorized: true };
    }
    window.clearTimeout(saveTimer.current);
    pending.current = null;
    const current = landscapeRef.current;
    const at = Math.max(Date.now(), atRef.current + 1);
    atRef.current = at;
    writeLocalLandscape(current, at);
    setSaveStatus('saving');
    const result = await saveAccountState('landscape', current, at);
    if (result.ok) {
      setSaveStatus('saved');
      return { ok: true };
    }
    setSaveStatus(result.unauthorized ? 'guest' : 'error');
    return { ok: false, unauthorized: result.unauthorized };
  };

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
    saveStatus,
    saveNow,
    pendingRestored,
    clearPendingRestored: () => setPendingRestored(false),
  };
}
