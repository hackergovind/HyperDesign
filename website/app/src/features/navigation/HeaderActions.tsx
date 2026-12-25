import { Check, Download, Layers, Loader2, MessageCircle, MessageSquare, Moon, Save, Share2, Sparkles, Sun } from 'lucide-react';
import type { SaveStatus } from '../../app/hooks/useLandscapeStore';

interface HeaderActionsProps {
  darkMode: boolean;
  commentCount: number;
  hasAiGuide?: boolean;
  aiChatOpen?: boolean;
  saveStatus?: SaveStatus;
  onSaveDiagram?: () => void;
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
  saveStatus = 'guest',
  onSaveDiagram,
  onToggleDarkMode,
  onOpenDemos,
  onOpenAiHead,
  onToggleAiChat,
  onOpenShare,
  onOpenExport,
}: HeaderActionsProps) {
  const saveLabel =
    saveStatus === 'saving'
      ? 'Saving…'
      : saveStatus === 'saved'
        ? 'Saved'
        : 'Save';
  const saveTitle =
    saveStatus === 'guest'
      ? 'Sign in to save diagram (Ctrl+S)'
      : saveStatus === 'error'
        ? 'Save failed — click to retry (Ctrl+S)'
        : 'Save diagram to your account (Ctrl+S)';

  return (
    <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
      {onOpenDemos && (
        <button
          type="button"
          data-testid="appbar-demos"
          onClick={onOpenDemos}
          className="hidden min-[380px]:flex h-8 px-2 lg:px-2.5 rounded-md border border-rock-600 bg-rock-800 hover:bg-rock-700 text-xs font-semibold text-rock-100 items-center gap-1.5 transition whitespace-nowrap shrink-0"
          title="Open 6 ready-made production demo blueprints (incl. Agentic RAG)"
        >
          <Layers className="w-3.5 h-3.5 text-n8n-300 shrink-0" />
          <span className="hidden lg:inline">Demos</span>
        </button>
      )}
      {onOpenAiHead && (
        <button
          type="button"
          data-testid="appbar-ai-head"
          onClick={onOpenAiHead}
          className="h-8 px-2 lg:px-2.5 rounded-md bg-n8n-400/20 hover:bg-n8n-400/30 border border-n8n-600/45 dark:border-n8n-400/45 text-n8n-300 text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap shrink-0"
          title="Open AI Architect Head — generate L1/L2/L3 architecture + mini guide"
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden md:inline">{hasAiGuide ? 'AI Guide' : 'AI Head'}</span>
        </button>
      )}
      {onToggleAiChat && (
        <button
          type="button"
          data-testid="appbar-ai-chat"
          onClick={onToggleAiChat}
          className={`h-8 px-2 lg:px-2.5 rounded-md border text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
            aiChatOpen
              ? 'bg-n8n-400 border-n8n-500 text-neutral-900 shadow-sm'
              : 'bg-rock-800 hover:bg-rock-700 border-rock-600 text-rock-100'
          }`}
          title="Open AI Doubt Chat & History"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden md:inline">AI Chat</span>
        </button>
      )}
      {onToggleDarkMode && (
        <button
          type="button"
          data-testid="theme-toggle"
          onClick={onToggleDarkMode}
          className="h-8 w-8 rounded-md border border-rock-700 bg-rock-800 hover:bg-rock-700 text-rock-200 hover:text-rock-0 flex items-center justify-center transition shrink-0"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? <Sun className="w-4 h-4 text-[#e1ff00]" /> : <Moon className="w-4 h-4" />}
        </button>
      )}

      <button
        type="button"
        className="hidden xl:flex h-8 px-2 rounded-md hover:bg-rock-800 text-rock-300 hover:text-rock-0 items-center gap-1 text-xs transition shrink-0"
        title="Comments on this workflow"
      >
        <MessageSquare className="w-3.5 h-3.5" />
        <span className="tabular-nums">{commentCount}</span>
      </button>

      <button
        type="button"
        data-testid="appbar-share"
        onClick={onOpenShare}
        className="hidden sm:flex h-8 px-2 lg:px-3 rounded-md border border-rock-600 bg-rock-800 hover:bg-rock-700 text-xs font-medium text-rock-100 items-center gap-1.5 transition whitespace-nowrap shrink-0"
        title="Share workflow"
      >
        <Share2 className="w-3.5 h-3.5 shrink-0" />
        <span className="hidden lg:inline">Share</span>
      </button>

      {onSaveDiagram && (
        <button
          type="button"
          data-testid="appbar-save"
          onClick={onSaveDiagram}
          disabled={saveStatus === 'saving'}
          className={`h-8 px-2.5 lg:px-3 rounded-md border text-xs font-semibold flex items-center gap-1.5 transition shrink-0 whitespace-nowrap ${
            saveStatus === 'error'
              ? 'border-red-500/60 bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20'
              : saveStatus === 'saved'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15'
                : 'border-rock-600 bg-rock-800 hover:bg-rock-700 text-rock-100'
          }`}
          title={saveTitle}
        >
          {saveStatus === 'saving' ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
          ) : saveStatus === 'saved' ? (
            <Check className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <Save className="w-3.5 h-3.5 shrink-0" />
          )}
          <span className="hidden md:inline">{saveLabel}</span>
        </button>
      )}

      <button
        type="button"
        data-testid="appbar-export"
        onClick={onOpenExport}
        className="h-8 px-2.5 lg:px-3.5 rounded-md bg-n8n-400 hover:bg-n8n-500 text-xs font-semibold text-neutral-900 flex items-center gap-1.5 transition shadow-sm whitespace-nowrap shrink-0"
        title="Export workflow (JSON / SVG)"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className="hidden sm:inline">Export</span>
      </button>
    </div>
  );
}
