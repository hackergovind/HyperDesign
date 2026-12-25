import { useState } from 'react';
import type { SaveStatus } from '../../app/hooks/useLandscapeStore';
import type { ActiveFilters, Diagram, DraftRecord, ModelObject, TeamRecord } from '../../types';
import { collectAllTags, collectAllTechs, countActiveFilters } from '../../lib/filters';
import { NavRail } from './NavRail';
import { NavHistoryButtons, UndoRedoButtons } from './HistoryButtons';
import { CurrentDiagramMenu } from './CurrentDiagramMenu';
import { DraftsMenu } from './DraftsMenu';
import { WorkflowsMenu } from './WorkflowsMenu';
import { FlowsMenu } from './FlowsMenu';
import { FilterMenu } from './FilterMenu';
import { HeaderActions } from './HeaderActions';
import { FlowPlaybackBar } from './FlowPlaybackBar';
import type { NavMenu } from './navTypes';

export interface FloatingNavProps {
  diagrams: Diagram[];
  activeDiagram: Diagram;
  allObjects: ModelObject[];
  drafts: DraftRecord[];
  activeDraftId: string | null;
  teams: TeamRecord[];
  canGoBack: boolean;
  canGoForward: boolean;
  canUndo: boolean;
  canRedo: boolean;
  filters: ActiveFilters;
  activeFlowId: string | null;
  activeFlowStepIndex: number | null;
  libraryOpen?: boolean;
  allActive?: boolean;
  darkMode?: boolean;
  validationErrorCount?: number;
  onToggleLibrary?: () => void;
  onToggleAllActive?: () => void;
  onToggleDarkMode?: () => void;
  onOpenDiagramsPopup: () => void;
  diagramsPopupOpen?: boolean;
  docsOpen?: boolean;
  onOpenDocs?: () => void;
  onBack: () => void;
  onForward: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onSelectDiagram: (id: string) => void;
  onCreateDiagram: (name: string, level: 1 | 2 | 3) => void;
  onUpdateDiagramMeta: (patch: Partial<Pick<Diagram, 'name' | 'description'>>) => void;
  onSelectDraft: (id: string | null) => void;
  onCreateDraft: (name: string) => void;
  onFiltersChange: (f: ActiveFilters) => void;
  onSelectFlow: (flowId: string | null) => void;
  onFlowStepChange: (idx: number | null) => void;
  onCreateFlow: (name: string) => void;
  onOpenSearchModal: () => void;
  onOpenShare: () => void;
  onOpenExport: () => void;
  saveStatus?: SaveStatus;
  onSaveDiagram?: () => void;
  onOpenShortcuts: () => void;
  onOpenMcp: () => void;
  onLoadSample: () => void;
  onOpenDemos?: () => void;
  onOpenAiHead?: () => void;
  hasAiGuide?: boolean;
  onToggleAiChat?: () => void;
  aiChatOpen?: boolean;
}

export function FloatingNav({
  diagrams,
  activeDiagram,
  allObjects,
  drafts,
  activeDraftId,
  teams,
  canGoBack,
  canGoForward,
  canUndo,
  canRedo,
  filters,
  activeFlowId,
  activeFlowStepIndex,
  libraryOpen = false,
  darkMode = false,
  onToggleLibrary,
  onToggleDarkMode,
  onOpenDiagramsPopup,
  diagramsPopupOpen = false,
  docsOpen = false,
  onOpenDocs,
  onBack,
  onForward,
  onUndo,
  onRedo,
  onSelectDiagram,
  onCreateDiagram,
  onUpdateDiagramMeta,
  onSelectDraft,
  onCreateDraft,
  onFiltersChange,
  onSelectFlow,
  onFlowStepChange,
  onCreateFlow,
  onOpenSearchModal,
  onOpenShare,
  onOpenExport,
  saveStatus,
  onSaveDiagram,
  onOpenShortcuts,
  onOpenMcp,
  onLoadSample,
  onOpenDemos,
  onOpenAiHead,
  hasAiGuide = false,
  onToggleAiChat,
  aiChatOpen = false,
}: FloatingNavProps) {
  const [openMenu, setOpenMenu] = useState<NavMenu>(null);
  const toggle = (m: NavMenu) => setOpenMenu((cur) => (cur === m ? null : m));
  const closeMenu = () => setOpenMenu(null);

  const allTags = collectAllTags(allObjects);
  const allTechs = collectAllTechs(allObjects);
  const activeFilterCount = countActiveFilters(filters);

  const activeFlow = activeFlowId
    ? activeDiagram.flows.find((f) => f.id === activeFlowId) ?? null
    : null;
  const activeDraft = activeDraftId ? drafts.find((d) => d.id === activeDraftId) ?? null : null;

  return (
    <>
      <NavRail
        openMenu={openMenu}
        libraryOpen={libraryOpen}
        flowsActive={Boolean(activeFlow)}
        diagramsPopupOpen={diagramsPopupOpen}
        docsOpen={docsOpen}
        onToggleMenu={toggle}
        onToggleLibrary={onToggleLibrary}
        onOpenSearchModal={onOpenSearchModal}
        onOpenDiagramsPopup={onOpenDiagramsPopup}
        onOpenDocs={onOpenDocs}
        onOpenMcp={onOpenMcp}
        onOpenShortcuts={onOpenShortcuts}
        onLoadSample={onLoadSample}
      />

      {/* Full-Width Responsive Top Editor Header */}
      <header className="fixed left-12 sm:left-14 right-0 top-0 h-14 z-30 bg-rock-925 border-b border-rock-750 px-2 sm:px-3 flex items-center justify-between gap-2 min-w-0">
        {/* Left: Navigation, Workflow Name, Drafts, Undo/Redo */}
        <div className="flex items-center gap-1 sm:gap-1.5 min-w-0 flex-1">
          <div className="hidden md:flex items-center shrink-0">
            <NavHistoryButtons
              canGoBack={canGoBack}
              canGoForward={canGoForward}
              onBack={onBack}
              onForward={onForward}
            />
          </div>

          <div className="h-5 mx-1 border-r border-rock-750 hidden md:block shrink-0" />

          <CurrentDiagramMenu
            diagram={activeDiagram}
            open={openMenu === 'current'}
            onToggle={() => toggle('current')}
            onUpdateMeta={onUpdateDiagramMeta}
          />

          <div className="hidden 2xl:block shrink-0">
            <DraftsMenu
              drafts={drafts}
              activeDraftId={activeDraftId}
              activeDraft={activeDraft}
              open={openMenu === 'drafts'}
              onToggle={() => toggle('drafts')}
              onClose={closeMenu}
              onSelectDraft={onSelectDraft}
              onCreateDraft={onCreateDraft}
            />
          </div>

          <div className="h-5 mx-1 border-r border-rock-750 hidden 2xl:block shrink-0" />

          <div className="hidden lg:flex items-center shrink-0">
            <UndoRedoButtons canUndo={canUndo} canRedo={canRedo} onUndo={onUndo} onRedo={onRedo} />
          </div>
        </div>

        {/* Center: Segmented Pill Switcher (Editor / Workflows / Flows / Filter) */}
        <div
          data-testid="diagram-action-bar"
          className="hidden 2xl:flex items-center gap-0.5 p-1 rounded-lg bg-rock-800 border border-rock-750 shrink-0"
        >
          <span className="h-7 px-3 rounded-md bg-rock-925 shadow-sm flex items-center text-xs font-semibold text-rock-0">
            Editor
          </span>

          <WorkflowsMenu
            diagrams={diagrams}
            activeDiagramId={activeDiagram.id}
            open={openMenu === 'diagrams'}
            onToggle={() => toggle('diagrams')}
            onClose={closeMenu}
            onSelectDiagram={onSelectDiagram}
            onCreateDiagram={onCreateDiagram}
            onOpenDiagramsPopup={onOpenDiagramsPopup}
          />

          <FlowsMenu
            flows={activeDiagram.flows}
            activeFlowId={activeFlowId}
            activeFlow={activeFlow}
            open={openMenu === 'flows'}
            onToggle={() => toggle('flows')}
            onClose={closeMenu}
            onSelectFlow={onSelectFlow}
            onFlowStepChange={onFlowStepChange}
            onCreateFlow={onCreateFlow}
          />

          <FilterMenu
            filters={filters}
            activeFilterCount={activeFilterCount}
            allTags={allTags}
            allTechs={allTechs}
            teams={teams}
            open={openMenu === 'filter'}
            onToggle={() => toggle('filter')}
            onFiltersChange={onFiltersChange}
          />
        </div>

        {/* Right: Theme Toggle, Comments, Share, Save, Export */}
        <HeaderActions
          darkMode={darkMode}
          commentCount={activeDiagram.comments.length}
          hasAiGuide={hasAiGuide}
          aiChatOpen={aiChatOpen}
          saveStatus={saveStatus}
          onSaveDiagram={onSaveDiagram}
          onToggleDarkMode={onToggleDarkMode}
          onOpenDemos={onOpenDemos}
          onOpenAiHead={onOpenAiHead}
          onToggleAiChat={onToggleAiChat}
          onOpenShare={onOpenShare}
          onOpenExport={onOpenExport}
        />
      </header>

      {/* Active Flow Step Playback Bar (centered under header when playing a flow) */}
      {activeFlow && activeFlow.steps.length > 0 && (
        <FlowPlaybackBar
          flow={activeFlow}
          stepIndex={activeFlowStepIndex}
          onFlowStepChange={onFlowStepChange}
          onSelectFlow={onSelectFlow}
        />
      )}
    </>
  );
}
