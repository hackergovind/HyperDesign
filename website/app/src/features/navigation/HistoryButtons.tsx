import { ArrowLeft, ArrowRight, Redo2, Undo2 } from 'lucide-react';
import { IconButton } from '../../sushi/atoms/IconButton';

interface NavHistoryButtonsProps {
  canGoBack: boolean;
  canGoForward: boolean;
  onBack: () => void;
  onForward: () => void;
}

export function NavHistoryButtons({ canGoBack, canGoForward, onBack, onForward }: NavHistoryButtonsProps) {
  return (
    <div className="flex items-center">
      <IconButton
        size="sm"
        look="ghost"
        data-testid="editor-navbar-back"
        disabled={!canGoBack}
        onClick={onBack}
        title="Back"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
      </IconButton>
      <IconButton
        size="sm"
        look="ghost"
        data-testid="editor-navbar-forward"
        disabled={!canGoForward}
        onClick={onForward}
        title="Forward"
      >
        <ArrowRight className="w-3.5 h-3.5" />
      </IconButton>
    </div>
  );
}

interface UndoRedoButtonsProps {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}

export function UndoRedoButtons({ canUndo, canRedo, onUndo, onRedo }: UndoRedoButtonsProps) {
  return (
    <div className="hidden md:flex items-center">
      <IconButton size="sm" look="ghost" disabled={!canUndo} onClick={onUndo} title="Undo (Ctrl+Z)">
        <Undo2 className="w-3.5 h-3.5" />
      </IconButton>
      <IconButton size="sm" look="ghost" disabled={!canRedo} onClick={onRedo} title="Redo (Ctrl+Shift+Z)">
        <Redo2 className="w-3.5 h-3.5" />
      </IconButton>
    </div>
  );
}
