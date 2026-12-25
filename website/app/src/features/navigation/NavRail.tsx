import { BookOpen, Boxes, HelpCircle, Layers, Search, Shuffle, Terminal } from 'lucide-react';
import { LogoMark } from '../../sushi/atoms/LogoMark';
import type { NavMenu } from './navTypes';

interface NavRailProps {
  openMenu: NavMenu;
  libraryOpen: boolean;
  flowsActive: boolean;
  diagramsPopupOpen: boolean;
  docsOpen?: boolean;
  onToggleMenu: (m: NavMenu) => void;
  onToggleLibrary?: () => void;
  onOpenSearchModal: () => void;
  onOpenDiagramsPopup: () => void;
  onOpenDocs?: () => void;
  onOpenMcp: () => void;
  onOpenShortcuts: () => void;
  onLoadSample: () => void;
}

export function NavRail({
  openMenu,
  libraryOpen,
  flowsActive,
  diagramsPopupOpen,
  docsOpen = false,
  onToggleMenu,
  onToggleLibrary,
  onOpenSearchModal,
  onOpenDiagramsPopup,
  onOpenDocs,
  onOpenMcp,
  onOpenShortcuts,
  onLoadSample,
}: NavRailProps) {
  return (
    <aside
      data-testid="n8n-left-rail"
      className="fixed left-0 top-0 bottom-0 w-14 z-40 bg-rock-925 border-r border-rock-750 flex flex-col items-center py-3 justify-between"
    >
      <div className="flex flex-col items-center gap-2 w-full px-2">
        <button
          type="button"
          onClick={onOpenDiagramsPopup}
          className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-rock-800 transition mb-1"
          title="Workflow Studio — Diagrams (L1)"
        >
          <LogoMark />
        </button>

        <div className="w-6 border-t border-rock-750/80 mb-1" />

        {onToggleLibrary && (
          <button
            type="button"
            onClick={onToggleLibrary}
            className={`h-9 w-9 rounded-lg flex items-center justify-center transition ${
              libraryOpen
                ? 'bg-n8n-400/20 text-n8n-300'
                : 'text-rock-300 hover:bg-rock-800 hover:text-rock-0'
            }`}
            title="Nodes Library (242 SVGs)"
          >
            <Boxes className="w-[18px] h-[18px]" />
          </button>
        )}

        <button
          type="button"
          onClick={() => onToggleMenu('flows')}
          className={`h-9 w-9 rounded-lg flex items-center justify-center transition ${
            flowsActive || openMenu === 'flows'
              ? 'bg-n8n-400/20 text-n8n-300'
              : 'text-rock-300 hover:bg-rock-800 hover:text-rock-0'
          }`}
          title="Execution Flows"
        >
          <Shuffle className="w-[18px] h-[18px]" />
        </button>

        <button
          type="button"
          data-testid="search-bar-button"
          onClick={onOpenSearchModal}
          className="h-9 w-9 rounded-lg flex items-center justify-center text-rock-300 hover:bg-rock-800 hover:text-rock-0 transition"
          title="Search (Ctrl+K)"
        >
          <Search className="w-[18px] h-[18px]" />
        </button>

        <button
          type="button"
          data-testid="editor-navbar-diagrams-rail"
          onClick={onOpenDiagramsPopup}
          className={`h-9 w-9 rounded-lg flex items-center justify-center transition ${
            diagramsPopupOpen
              ? 'bg-n8n-400/20 text-n8n-300'
              : 'text-rock-300 hover:bg-rock-800 hover:text-rock-0'
          }`}
          title="Diagrams (Main L1 Projects)"
        >
          <Layers className="w-[18px] h-[18px]" />
        </button>
      </div>

      <div className="flex flex-col items-center gap-2 w-full px-2">
        {onOpenDocs && (
          <button
            type="button"
            data-testid="docs-rail-button"
            onClick={onOpenDocs}
            className={`h-9 w-9 rounded-lg flex items-center justify-center transition ${
              docsOpen
                ? 'bg-n8n-400/20 text-n8n-300'
                : 'text-rock-400 hover:bg-rock-800 hover:text-rock-0'
            }`}
            title="Tool Documentation (280+ Tools)"
          >
            <BookOpen className="w-[17px] h-[17px]" />
          </button>
        )}

        <button
          type="button"
          onClick={onOpenMcp}
          className="h-9 w-9 rounded-lg flex items-center justify-center text-rock-400 hover:bg-rock-800 hover:text-rock-0 transition"
          title="Connect AI (MCP)"
        >
          <Terminal className="w-[17px] h-[17px]" />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => onToggleMenu('help')}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-rock-400 hover:bg-rock-800 hover:text-rock-0 transition"
            title="Help & Shortcuts"
          >
            <HelpCircle className="w-[18px] h-[18px]" />
          </button>
          {openMenu === 'help' && (
            <div className="fixed left-16 bottom-12 w-56 rounded-lg border border-rock-700 bg-rock-925 shadow-2xl py-1.5 z-50 text-xs">
              <button
                type="button"
                onClick={() => {
                  onOpenMcp();
                  onToggleMenu(null);
                }}
                className="w-full px-3 py-2 text-left text-n8n-300 hover:bg-rock-800"
              >
                Connect AI (MCP)
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenShortcuts();
                  onToggleMenu(null);
                }}
                className="w-full px-3 py-2 text-left text-rock-200 hover:bg-rock-800"
              >
                Keyboard shortcuts
              </button>
              <button
                type="button"
                onClick={() => {
                  onLoadSample();
                  onToggleMenu(null);
                }}
                className="w-full px-3 py-2 text-left text-emerald-400 hover:bg-rock-800"
              >
                Load sample architecture
              </button>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => onToggleMenu('user')}
            className="h-8 w-8 rounded-full bg-n8n-400 text-xs font-bold text-neutral-900 flex items-center justify-center hover:ring-2 hover:ring-n8n-400/60 transition"
            title="Kecome"
          >
            K
          </button>
          {openMenu === 'user' && (
            <div className="fixed left-16 bottom-3 w-48 rounded-lg border border-rock-700 bg-rock-925 shadow-2xl p-3 z-50 text-xs">
              <div className="font-semibold text-rock-0">Kecome</div>
              <div className="text-rock-400 text-[11px]">Admin · Workflow Studio</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
