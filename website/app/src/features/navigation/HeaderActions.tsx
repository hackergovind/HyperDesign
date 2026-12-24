import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react';
import { Download, MessageSquare, Moon, Share2, Sun } from 'lucide-react';

interface HeaderActionsProps {
  darkMode: boolean;
  commentCount: number;
  onToggleDarkMode?: () => void;
  onOpenShare: () => void;
  onOpenExport: () => void;
}

export function HeaderActions({
  darkMode,
  commentCount,
  onToggleDarkMode,
  onOpenShare,
  onOpenExport,
}: HeaderActionsProps) {
  return (
    <div className="flex items-center gap-2 shrink-0">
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

      <div className="flex items-center gap-1.5 pl-2 ml-0.5 border-l border-rock-700">
        <Show when="signed-out">
          <SignInButton mode="modal">
            <button
              type="button"
              data-testid="appbar-signin"
              className="h-8 px-3 rounded-md border border-rock-600 bg-rock-800 hover:bg-rock-700 text-xs font-medium text-rock-100 transition whitespace-nowrap"
            >
              Sign in
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button
              type="button"
              data-testid="appbar-signup"
              className="h-8 px-3 rounded-md bg-neutral-900 dark:bg-white hover:opacity-90 text-xs font-semibold text-white dark:text-neutral-900 transition whitespace-nowrap"
            >
              Sign up
            </button>
          </SignUpButton>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </div>
    </div>
  );
}
