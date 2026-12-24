import { ArrowLeft, BookOpen, X } from 'lucide-react';
import type { ToolDoc } from '../../data/toolDocs';

interface DocsHeaderProps {
  browseAll: boolean;
  docCount: number;
  activeDoc: ToolDoc;
  onBrowseAll: () => void;
  onClose: () => void;
}

export function DocsHeader({ browseAll, docCount, activeDoc, onBrowseAll, onClose }: DocsHeaderProps) {
  return (
    <div className="px-5 py-3 border-b border-rock-750 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        {!browseAll ? (
          <button
            type="button"
            onClick={onBrowseAll}
            className="h-8 px-2.5 rounded-lg border border-rock-750 hover:bg-rock-800 text-xs font-medium text-rock-200 hover:text-rock-0 flex items-center gap-1.5 transition shrink-0"
            title="Browse all tool docs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Docs</span>
          </button>
        ) : (
          <div className="h-8 w-8 rounded-lg bg-n8n-400/20 border border-n8n-600/50 dark:border-n8n-400/40 flex items-center justify-center text-n8n-300 shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
        )}
        <div className="min-w-0">
          <div className="text-sm font-bold text-rock-0 truncate">
            {browseAll ? (
              <>
                Tool Documentation <span className="text-rock-400 font-medium">({docCount})</span>
              </>
            ) : (
              activeDoc.name
            )}
          </div>
          <div className="text-[11px] text-rock-400 truncate">
            {browseAll
              ? 'Select any tool to open its individual document'
              : `${activeDoc.categoryLabel} · ${
                  activeDoc.mode === 'executable' ? 'Executable' : 'Design Only'
                }`}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="h-8 w-8 rounded-lg hover:bg-rock-800 flex items-center justify-center text-rock-400 hover:text-rock-0 transition shrink-0"
        title="Close (Esc)"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
