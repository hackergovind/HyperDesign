import { BookOpen, Boxes, HelpCircle, Layers, LogIn, LogOut, Search, Shuffle, Terminal, User } from 'lucide-react';
import { getSession, signOut } from '../../lib/account';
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
      className="fixed left-0 top-0 bottom-0 w-12 sm:w-14 z-40 bg-rock-925 border-r border-rock-750 flex flex-col items-center py-3 justify-between"
    >
      <div className="flex flex-col items-center gap-2 w-full px-1.5 sm:px-2">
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
          {(() => {
            const session = getSession();
            const initial = (session?.name || session?.email || '').trim().charAt(0).toUpperCase();
            return (
              <>
                <button
                  type="button"
                  data-testid="rail-account-button"
                  onClick={() => onToggleMenu('user')}
                  className={
                    session
                      ? 'h-8 w-8 rounded-full bg-n8n-400 text-xs font-bold text-neutral-900 flex items-center justify-center hover:ring-2 hover:ring-n8n-400/60 transition'
                      : 'h-8 w-8 rounded-full border border-rock-600 bg-rock-800 text-rock-200 hover:bg-rock-700 hover:text-rock-0 flex items-center justify-center transition'
                  }
                  title={session ? session.name || session.email : 'Sign in'}
                  aria-label={session ? `Account menu for ${session.name || session.email}` : 'Sign in menu'}
                >
                  {session ? initial || 'U' : <User className="w-4 h-4" />}
                </button>
                {openMenu === 'user' && (
                  <div className="fixed left-16 bottom-3 w-56 rounded-lg border border-rock-700 bg-rock-925 shadow-2xl p-3 z-50 text-xs space-y-2.5">
                    {session ? (
                      <>
                        <div>
                          <div className="font-semibold text-rock-0 truncate">{session.name || 'Signed in'}</div>
                          <div className="text-rock-400 text-[11px] truncate">{session.email}</div>
                        </div>
                        <button
                          type="button"
                          data-testid="rail-signout-button"
                          onClick={async () => {
                            await signOut();
                            window.location.href = '/studio.html';
                          }}
                          className="w-full h-8 px-2.5 rounded-md border border-rock-700 bg-rock-800 hover:bg-rock-700 text-rock-100 font-medium flex items-center justify-center gap-1.5 transition"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Sign out</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="text-[11px] leading-snug text-rock-300">
                          Not signed in. Sign in to save diagrams and drafts.
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <a
                            href="/auth.html?mode=login&reason=save&next=studio.html"
                            className="w-full h-8 px-2.5 rounded-md bg-n8n-400 hover:bg-n8n-500 text-neutral-900 font-semibold flex items-center justify-center gap-1.5 transition"
                          >
                            <LogIn className="w-3.5 h-3.5" />
                            <span>Log in</span>
                          </a>
                          <a
                            href="/auth.html?mode=signup&reason=save&next=studio.html"
                            className="w-full h-8 px-2.5 rounded-md border border-rock-600 bg-rock-800 hover:bg-rock-700 text-rock-100 font-medium flex items-center justify-center transition"
                          >
                            Sign up
                          </a>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </>
            );
          })()}
        </div>
      </div>
    </aside>
  );
}
