import { useEffect } from 'react';

export interface KeyboardShortcutDeps {
  onToggleSearch: () => void;
  onSaveDiagram?: () => void;
  onCloseModals: () => void;
  onExitCommentMode: () => void;
  onUndo: () => void;
  onRedo: () => void;
  selectedObjectId: string | null;
  selectedConnectionId: string | null;
  onRemoveFromDiagram: (objectId: string) => void;
  onDeleteConnection: (connId: string) => void;
}

export function useKeyboardShortcuts(deps: KeyboardShortcutDeps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        if (deps.onSaveDiagram) {
          e.preventDefault();
          deps.onSaveDiagram();
        }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        deps.onToggleSearch();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !isInput) {
        e.preventDefault();
        if (e.shiftKey) deps.onRedo();
        else deps.onUndo();
        return;
      }
      if (e.key === 'Escape') {
        deps.onCloseModals();
        deps.onExitCommentMode();
        return;
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && !isInput) {
        if (deps.selectedObjectId) {
          deps.onRemoveFromDiagram(deps.selectedObjectId);
        } else if (deps.selectedConnectionId) {
          deps.onDeleteConnection(deps.selectedConnectionId);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });
}
