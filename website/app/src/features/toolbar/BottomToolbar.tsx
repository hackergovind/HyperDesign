import { useState } from 'react';
import { FlaskConical, Layers, Plus } from 'lucide-react';
import type { ObjectKind } from '../../types';
import { AddObjectMenu } from './AddObjectMenu';
import { QuickActionRail } from './QuickActionRail';
import { ZoomControls } from './ZoomControls';

interface BottomToolbarProps {
  zoom: number;
  commentMode: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomReset: () => void;
  onAddObject: (kind: ObjectKind) => void;
  onOpenPrompt: () => void;
  onToggleCommentMode: () => void;
  libraryOpen: boolean;
  onToggleLibrary: () => void;
  validationErrorCount: number;
  onExecuteWorkflow?: () => void;
  simLabOpen?: boolean;
}

function ExecuteWorkflowButton({
  validationErrorCount,
  onClick,
}: {
  validationErrorCount: number;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-10 px-5 rounded-lg text-[13px] font-semibold flex items-center gap-2 shadow-lg transition ${
        validationErrorCount > 0
          ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/20'
          : 'bg-n8n-400 hover:bg-n8n-500 text-neutral-900 shadow-n8n-400/25'
      }`}
      title="Activate & simulate workflow nodes"
    >
      <FlaskConical className="w-4 h-4" />
      <span>
        {validationErrorCount > 0
          ? `Test (${validationErrorCount} errors)`
          : 'Execute workflow'}
      </span>
    </button>
  );
}

function NodesToggleButton({
  libraryOpen,
  onToggleLibrary,
}: {
  libraryOpen: boolean;
  onToggleLibrary: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggleLibrary}
      className={`h-10 px-3.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border shadow-lg transition ${
        libraryOpen
          ? 'bg-n8n-400/15 border-n8n-400 text-n8n-300'
          : 'bg-rock-925 hover:bg-rock-800 border-rock-600 text-rock-100'
      }`}
      title="Toggle 242 SVG Nodes Panel"
    >
      <Layers className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">Nodes (284)</span>
    </button>
  );
}

export function BottomToolbar({
  zoom,
  commentMode,
  onZoomIn,
  onZoomOut,
  onZoomReset,
  onAddObject,
  onOpenPrompt,
  onToggleCommentMode,
  libraryOpen,
  onToggleLibrary,
  validationErrorCount,
  onExecuteWorkflow,
  simLabOpen = false,
}: BottomToolbarProps) {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <>
      {!libraryOpen && (
        <QuickActionRail
          commentMode={commentMode}
          onToggleLibrary={onToggleLibrary}
          onOpenPrompt={onOpenPrompt}
          onToggleCommentMode={onToggleCommentMode}
        />
      )}

      {!simLabOpen && (
        <ZoomControls
          zoom={zoom}
          onZoomIn={onZoomIn}
          onZoomOut={onZoomOut}
          onZoomReset={onZoomReset}
        />
      )}

      {!simLabOpen && (
        <div
          data-testid="editor-toolbar"
          className="fixed left-[calc(50%+28px)] -translate-x-1/2 bottom-4 z-30 flex items-center gap-2"
        >
          <div className="relative">
            <button
              type="button"
              data-testid="editor-toolbar-add"
              onClick={() => setAddOpen((v) => !v)}
              className="h-10 px-3.5 rounded-lg bg-rock-925 hover:bg-rock-800 border border-rock-600 text-rock-100 text-xs font-semibold flex items-center gap-1.5 shadow-sm transition"
            >
              <Plus className="w-4 h-4" />
              <span>Add object</span>
            </button>

            {addOpen && <AddObjectMenu onAddObject={onAddObject} onClose={() => setAddOpen(false)} />}
          </div>

          <ExecuteWorkflowButton
            validationErrorCount={validationErrorCount}
            onClick={onExecuteWorkflow}
          />

          <NodesToggleButton libraryOpen={libraryOpen} onToggleLibrary={onToggleLibrary} />
        </div>
      )}
    </>
  );
}
