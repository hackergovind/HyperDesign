import { Download, Layers, MessageCircle, MessageSquare, Moon, Share2, Sparkles, Sun } from 'lucide-react';

interface HeaderActionsProps {
  darkMode: boolean;
  commentCount: number;
  hasAiGuide?: boolean;
  aiChatOpen?: boolean;
  onToggleDarkMode?: () => void;
  onOpenDemos?: () => void;
  onOpenAiHead?: () => void;
  onToggleAiChat?: () => void;
  onOpenShare: () => void;
  onOpenExport: () => void;
}

export function HeaderActions({
  darkMode,
  commentCount,
  hasAiGuide = false,
  aiChatOpen = false,
  onToggleDarkMode,
  onOpenDemos,
  onOpenAiHead,
  onToggleAiChat,
  onOpenShare,
  onOpenExport,
}: HeaderActionsProps) {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
      {onOpenDemos && (
        <button
          type="button"
          data-testid="appbar-demos"
          onClick={onOpenDemos}
          className="h-8 px-2.5 rounded-md border border-rock-600 bg-rock-800 hover:bg-rock-700 text-xs font-semibold text-rock-100 flex items-center gap-1.5 transition"
          title="Open 6 ready-made production demo blueprints (incl. Agentic RAG)"
        >
          <Layers className="w-3.5 h-3.5 text-n8n-300" />
          <span className="hidden md:inline">Demos</span>
        </button>
      )}
      {onOpenAiHead && (
        <button
          type="button"
          data-testid="appbar-ai-head"
          onClick={onOpenAiHead}
          className="h-8 px-2.5 rounded-md bg-n8n-400/20 hover:bg-n8n-400/30 border border-n8n-600/45 dark:border-n8n-400/45 text-n8n-300 text-xs font-bold flex items-center gap-1.5 transition"
          title="Open AI Architect Head — generate L1/L2/L3 architecture + mini guide"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{hasAiGuide ? 'AI Guide' : 'AI Head'}</span>
        </button>
      )}
      {onToggleAiChat && (
        <button
          type="button"
          data-testid="appbar-ai-chat"
          onClick={onToggleAiChat}
          className={`h-8 px-2.5 rounded-md border text-xs font-bold flex items-center gap-1.5 transition ${
            aiChatOpen
              ? 'bg-n8n-400 border-n8n-500 text-neutral-900 shadow-sm'
              : 'bg-rock-800 hover:bg-rock-700 border-rock-600 text-rock-100'
          }`}
          title="Open AI Doubt Chat & History"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">AI Chat</span>
        </button>
      )}
      {onToggleDarkMode && (
        <button
          type="button"
          data-testid="theme-toggle"
          onClick={onToggleDarkMode}
          className="h-8 w-8 rounded-md border border-rock-700 bg-rock-800 hover:bg-rock-700 text-rock-200 hover:text-rock-0 flex items-center justify-center transition"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? <Sun className="w-4 h-4 text-[#e1ff00]" /> : <Moon className="w-4 h-4" />}
        </button>
      )}

      <button
        type="button"
        className="h-8 px-2 rounded-md hover:bg-rock-800 text-rock-300 hover:text-rock-0 flex items-center gap-1 text-xs transition"
        title="Comments on this workflow"
      >
        <MessageSquare className="w-3.5 h-3.5" />
        <span className="tabular-nums">{commentCount}</span>
      </button>

      <button
        type="button"
        data-testid="appbar-share"
        onClick={onOpenShare}
        className="h-8 px-3 rounded-md border border-rock-600 bg-rock-800 hover:bg-rock-700 text-xs font-medium text-rock-100 flex items-center gap-1.5 transition"
      >
        <Share2 className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Share</span>
      </button>

      <button
        type="button"
        data-testid="appbar-export"
        onClick={onOpenExport}
        className="h-8 px-3.5 rounded-md bg-n8n-400 hover:bg-n8n-500 text-xs font-semibold text-neutral-900 flex items-center gap-1.5 transition shadow-sm"
        title="Export workflow (JSON / SVG)"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Export</span>
      </button>
    </div>
  );
}
