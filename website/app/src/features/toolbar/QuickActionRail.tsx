import { MessageSquarePlus, Plus, Sparkles } from 'lucide-react';

interface QuickActionRailProps {
  commentMode: boolean;
  onToggleLibrary: () => void;
  onOpenPrompt: () => void;
  onToggleCommentMode: () => void;
}

export function QuickActionRail({
  commentMode,
  onToggleLibrary,
  onOpenPrompt,
  onToggleCommentMode,
}: QuickActionRailProps) {
  return (
    <div className="fixed right-4 top-[72px] z-20 flex flex-col gap-2">
      <button
        type="button"
        data-testid="editor-toolbar-library"
        onClick={onToggleLibrary}
        className="h-10 w-10 rounded-lg bg-rock-925 hover:bg-rock-800 border border-rock-600 text-rock-200 hover:text-rock-0 flex items-center justify-center shadow-sm transition"
        title="Open Nodes Panel (242 SVGs)"
      >
        <Plus className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={onOpenPrompt}
        className="h-10 w-10 rounded-lg bg-rock-925 hover:bg-rock-800 border border-rock-600 text-n8n-400 flex items-center justify-center shadow-sm transition"
        title="Prompt AI to add node"
      >
        <Sparkles className="w-4 h-4" />
      </button>

      <button
        type="button"
        data-testid="editor-toolbar-comment"
        onClick={onToggleCommentMode}
        className={`h-10 w-10 rounded-lg border flex items-center justify-center shadow-lg transition ${
          commentMode
            ? 'bg-n8n-400/20 border-n8n-400 text-n8n-300'
            : 'bg-rock-925 hover:bg-rock-800 border-rock-600 text-rock-200'
        }`}
        title="Add sticky note / comment"
      >
        <MessageSquarePlus className="w-4 h-4" />
      </button>
    </div>
  );
}
