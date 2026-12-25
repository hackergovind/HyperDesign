import { useEffect, useRef, useState } from 'react';
import type { GeneratedArchitecture } from '../ai/aiArchitect';
import { DEMO_WORKFLOWS, type DemoWorkflow } from '../data/demoWorkflows';
import { validateDiagramGraph } from '../data/svgRegistry';
import {
  consumePendingAction,
  getSession,
  isSignedIn,
  stashPendingSave,
  type SignInReason,
} from '../lib/account';
import { EMPTY_FILTERS } from '../lib/filters';
import type { ActiveFilters, Diagram, ModelObject } from '../types';
import { useLandscapeStore } from './hooks/useLandscapeStore';
import { useTheme } from './hooks/useTheme';
import { useNavigation } from './hooks/useNavigation';
import { useViewport } from './hooks/useViewport';
import { useSelection } from './hooks/useSelection';
import { useOverlays } from './hooks/useOverlays';
import { useSimulation } from './hooks/useSimulation';
import { useEditorActions } from './hooks/useEditorActions';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { DiagramCanvas } from '../features/canvas/DiagramCanvas';
import { FloatingNav } from '../features/navigation/FloatingNav';
import { BottomToolbar } from '../features/toolbar/BottomToolbar';
import { ComponentLibraryDrawer } from '../features/library/ComponentLibraryDrawer';
import { ObjectInspector } from '../features/inspector/ObjectInspector';
import { ToolDocsDrawer } from '../features/docs/ToolDocsDrawer';
import { WhiteboardNoteDrawer } from '../features/notes/WhiteboardNoteDrawer';
import { SimulationLabDrawer } from '../features/simulation/SimulationLabDrawer';
import { DiagramsPopup } from '../features/diagrams/DiagramsPopup';
import { SearchModal } from '../features/modals/SearchModal';
import { PromptModal } from '../features/modals/PromptModal';
import { ShareModal } from '../features/modals/ShareModal';
import { ExportModal } from '../features/modals/ExportModal';
import { SignInToSaveModal } from '../features/modals/SignInToSaveModal';
import { ShortcutsModal } from '../features/modals/ShortcutsModal';
import { McpModal } from '../features/modals/McpModal';
import { AiArchitectModal } from '../components/AiArchitectModal';
import { AiChatDrawer } from '../components/AiChatDrawer';
import { DemoWorkflowsModal } from '../components/DemoWorkflowsModal';

export function App() {
  const store = useLandscapeStore();
  const { landscape } = store;
  const theme = useTheme();

  const [filters, setFilters] = useState<ActiveFilters>(EMPTY_FILTERS);
  const [activeFlowId, setActiveFlowId] = useState<string | null>(null);
  const [activeFlowStepIndex, setActiveFlowStepIndex] = useState<number | null>(null);
  const [commentMode, setCommentMode] = useState(false);
  const [aiGeneratedArch, setAiGeneratedArch] = useState<GeneratedArchitecture | null>(null);
  const [signInReason, setSignInReason] = useState<SignInReason>('save');
  const [saveToast, setSaveToast] = useState<{ text: string; tone: 'ok' | 'err' } | null>(null);
  const toastTimerRef = useRef<number | undefined>(undefined);
  const pendingActionHandledRef = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const chatScopeId = getSession()?.email?.toLowerCase() ?? 'guest';

  const openSignInPrompt = (reason: SignInReason) => {
    setSignInReason(reason);
    overlays.setSignInModalOpen(true);
  };

  useEffect(() => {
    if (pendingActionHandledRef.current || !isSignedIn()) return;
    pendingActionHandledRef.current = true;
    const action = consumePendingAction();
    if (action === 'ai-head') {
      overlays.setAiModalOpen(true);
    } else if (action === 'ai-chat') {
      selection.clearSelection();
      overlays.setLibraryOpen(false);
      overlays.setDocsOpen(false);
      overlays.setNoteOpen(false);
      overlays.setSimLabOpen(false);
      overlays.setAiChatOpen(true);
    }
  }, []);

  const showSaveToast = (text: string, tone: 'ok' | 'err' = 'ok') => {
    window.clearTimeout(toastTimerRef.current);
    setSaveToast({ text, tone });
    toastTimerRef.current = window.setTimeout(() => setSaveToast(null), 3000);
  };

  useEffect(() => {
    if (!store.pendingRestored) return;
    store.clearPendingRestored();
    showSaveToast('Diagram saved to your account.');
  }, [store.pendingRestored]);

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), []);

  const navigation = useNavigation(landscape.diagrams[0].id);
  const viewport = useViewport();
  const overlays = useOverlays();
  const selection = useSelection(() => overlays.setLibraryOpen(false));
  const simulation = useSimulation(landscape, navigation.activeDiagramId, () =>
    overlays.setSimLabOpen(true)
  );

  const activeDiagram =
    landscape.diagrams.find((d) => d.id === navigation.activeDiagramId) ?? landscape.diagrams[0];

  const actions = useEditorActions({
    landscape,
    activeDiagram,
    store,
    navigation,
    viewport,
    simulation,
    setSelectedObjectId: selection.setSelectedObjectId,
    setSelectedConnectionId: selection.setSelectedConnectionId,
    setLibraryOpen: overlays.setLibraryOpen,
    setCommentMode,
    setFilters,
    setActiveFlowId,
    setActiveFlowStepIndex,
  });

  const graphValidation = validateDiagramGraph(activeDiagram, landscape.objects, landscape.connections);

  const placedSvgObjects = activeDiagram.placements
    .map((p) => landscape.objects.find((o) => o.id === p.objectId))
    .filter((o): o is ModelObject => Boolean(o?.svgSlug));
  const allActive =
    placedSvgObjects.length === 0 ||
    placedSvgObjects.some((o) => (o.runtimeState ?? 'active') === 'active');

  const selectedObject = landscape.objects.find((o) => o.id === selection.selectedObjectId) ?? null;
  const selectedConnection =
    landscape.connections.find((c) => c.id === selection.selectedConnectionId) ?? null;

  const toggleLibrary = () => {
    if (!overlays.libraryOpen) {
      selection.clearSelection();
      overlays.setAiChatOpen(false);
    }
    overlays.setLibraryOpen(!overlays.libraryOpen);
  };

  const handleOpenGeneratedArchitecture = (arch: GeneratedArchitecture) => {
    const allGeneratedDiagrams = [arch.diagram, ...(arch.subDiagrams ?? [])];
    store.commit(
      (s) => ({
        ...s,
        objects: [...s.objects, ...arch.objects],
        connections: [...s.connections, ...arch.connections],
        diagrams: [...s.diagrams, ...allGeneratedDiagrams],
      }),
      { action: 'generated AI workflow', target: arch.title }
    );
    actions.navigateTo(arch.diagram.id);
    // Keep evaluation 100% manual — never auto-run simulation on open
    selection.clearSelection();
    setActiveFlowId(null);
    setActiveFlowStepIndex(null);
    simulation.setSimResult(null);
    overlays.setSimLabOpen(false);
    overlays.setLibraryOpen(false);
    overlays.setAiModalOpen(false);
    setAiGeneratedArch(arch);
    viewport.setZoom(0.78);
    viewport.setPan({ x: 20, y: 60 });
  };

  const handleOpenDemoWorkflow = (wf: DemoWorkflow) => {
    store.commit(
      (s) => {
        const existing = s.diagrams.some((d) => d.id === wf.diagram.id);
        if (existing) return s;
        return {
          ...s,
          objects: [...s.objects, ...wf.objects],
          connections: [...s.connections, ...wf.connections],
          diagrams: [...s.diagrams, wf.diagram],
        };
      },
      { action: 'opened demo blueprint', target: wf.title }
    );
    actions.navigateTo(wf.diagram.id);
    selection.clearSelection();
    setActiveFlowId(null);
    setActiveFlowStepIndex(null);
    simulation.setSimResult(null);
    overlays.setSimLabOpen(false);
    overlays.setLibraryOpen(false);
    overlays.setDemosModalOpen(false);
    setAiGeneratedArch(null);
    viewport.setZoom(0.76);
    viewport.setPan({ x: 20, y: 60 });
  };

  // Support launching a specific demo straight from the Hero page (?demo=<id>) — no login required
  const [isGuestDemo, setIsGuestDemo] = useState(false);
  const demoLoadedRef = useRef(false);
  useEffect(() => {
    if (demoLoadedRef.current) return;
    try {
      const demoId = new URLSearchParams(window.location.search).get('demo');
      if (!demoId) return;
      const wf = DEMO_WORKFLOWS.find((w) => w.id === demoId);
      if (!wf) return;
      demoLoadedRef.current = true;
      if (!getSession()) {
        setIsGuestDemo(true);
        store.setLandscape({
          name: wf.title,
          version: 'demo',
          objects: wf.objects,
          connections: wf.connections,
          diagrams: [wf.diagram],
          drafts: [],
          adrs: [],
          teams: [],
          history: [],
          activeDraftId: null,
        });
        actions.navigateTo(wf.diagram.id);
        selection.clearSelection();
        setActiveFlowId(null);
        setActiveFlowStepIndex(null);
        simulation.setSimResult(null);
        overlays.setSimLabOpen(false);
        overlays.setLibraryOpen(false);
        viewport.setZoom(0.76);
        viewport.setPan({ x: 20, y: 60 });
      } else {
        handleOpenDemoWorkflow(wf);
      }
    } catch {
      // ignore invalid URL
    }
  }, []);

  const handleSaveDiagram = async () => {
    if (!isSignedIn()) {
      openSignInPrompt('save');
      return;
    }
    const res = await store.saveNow();
    if (res.ok) {
      showSaveToast('Saved to your account.');
    } else if (res.unauthorized) {
      openSignInPrompt('save');
    } else {
      showSaveToast('Could not save. Check your connection and try again.', 'err');
    }
  };

  const handleCreateDraft = (name: string) => {
    if (!isSignedIn()) {
      openSignInPrompt('save');
      return;
    }
    actions.createDraftItem(name);
  };

  const handleOpenAiHead = () => {
    if (!isSignedIn()) {
      openSignInPrompt('ai-head');
      return;
    }
    overlays.setAiModalOpen(true);
  };

  const handleToggleAiChat = () => {
    if (!isSignedIn()) {
      openSignInPrompt('ai-chat');
      return;
    }
    overlays.setAiChatOpen((prev) => {
      const next = !prev;
      if (next) {
        selection.clearSelection();
        overlays.setLibraryOpen(false);
        overlays.setDocsOpen(false);
        overlays.setNoteOpen(false);
        overlays.setSimLabOpen(false);
      }
      return next;
    });
  };

  const redirectToAuthForSave = (mode: 'login' | 'signup') => {
    stashPendingSave(landscape, undefined, signInReason);
    window.location.href = `/auth.html?mode=${mode}&reason=${signInReason}&next=studio.html`;
  };

  useKeyboardShortcuts({
    onToggleSearch: () => overlays.setSearchModalOpen((v) => !v),
    onSaveDiagram: () => {
      void handleSaveDiagram();
    },
    onCloseModals: overlays.closeModals,
    onExitCommentMode: () => setCommentMode(false),
    onUndo: store.undo,
    onRedo: store.redo,
    selectedObjectId: selection.selectedObjectId,
    selectedConnectionId: selection.selectedConnectionId,
    onRemoveFromDiagram: actions.removeFromActiveDiagram,
    onDeleteConnection: actions.deleteConnection,
  });

  return (
    <div className="w-screen h-[100svh] bg-[var(--canvas-bg)] text-rock-100 overflow-hidden relative">
      <div className="w-full h-full pt-14 pl-12 sm:pl-14 relative overflow-hidden">
        <DiagramCanvas
          svgRef={svgRef}
          diagram={activeDiagram}
          allObjects={landscape.objects}
          allConnections={landscape.connections}
          allDiagrams={landscape.diagrams}
          teams={landscape.teams}
          zoom={viewport.zoom}
          pan={viewport.pan}
          selectedObjectId={selection.selectedObjectId}
          selectedConnectionId={selection.selectedConnectionId}
          filters={filters}
          activeFlowId={activeFlowId}
          activeFlowStepIndex={activeFlowStepIndex}
          commentMode={commentMode}
          onPanChange={viewport.setPan}
          onWheelZoom={viewport.onWheelZoom}
          onSelectObject={(id) => {
            if (id) overlays.setAiChatOpen(false);
            selection.selectObject(id);
          }}
          onSelectConnection={(id) => {
            if (id) overlays.setAiChatOpen(false);
            selection.selectConnection(id);
          }}
          onMovePlacement={actions.movePlacement}
          onResizePlacement={actions.resizePlacement}
          onDoubleClickCanvas={(x, y, kind) => actions.addObjectToDiagram(x, y, kind)}
          onCreateConnection={actions.createConnectionEdge}
          onFlipConnection={actions.flipConnection}
          onDeleteConnection={actions.deleteConnection}
          onDuplicateObject={actions.duplicateObject}
          onRemoveFromDiagram={actions.removeFromActiveDiagram}
          onZoomIntoObject={actions.zoomIntoObject}
          onAddComment={actions.addComment}
          onReplyComment={actions.replyComment}
          onToggleResolveComment={actions.toggleResolveComment}
          onDeleteComment={actions.deleteComment}
          onDropSvgNode={(entry, x, y) => actions.addSvgNode(entry, { x, y }, true)}
          invalidEdgeIds={graphValidation.invalidEdgeIds}
          simResult={simulation.simResult}
        />

        {/* Demo Return Link (no login required) */}
        {isGuestDemo && !activeDiagram.parentObjectId && (
          <div className="fixed left-[68px] top-[66px] z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-rock-925/95 border border-rock-700 shadow-md text-[11px]">
            <a
              href="/"
              className="font-semibold text-rock-100 hover:underline transition"
            >
              ← Back to Home
            </a>
          </div>
        )}

        {/* L1 → L2 → L3 Hierarchy Breadcrumb Bar */}
        {(() => {
          if (!activeDiagram.parentObjectId) return null;
          const chain: Diagram[] = [activeDiagram];
          let cur = activeDiagram;
          let guard = 0;
          while (cur.parentObjectId && guard < 5) {
            guard++;
            const parentDiag = landscape.diagrams.find((d) =>
              d.placements.some((p) => p.objectId === cur.parentObjectId)
            );
            if (!parentDiag) break;
            chain.unshift(parentDiag);
            cur = parentDiag;
          }
          return (
            <div
              data-testid="layer-breadcrumb-bar"
              className="fixed left-[58px] sm:left-[68px] top-[64px] z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rock-925/95 border border-rock-750 shadow-md text-[11px] max-w-[calc(100vw-72px)] overflow-x-auto"
            >
              {chain.map((d, idx) => (
                <div key={d.id} className="flex items-center gap-1.5 shrink-0">
                  {idx > 0 && <span className="text-rock-500">/</span>}
                  <button
                    type="button"
                    onClick={() => actions.navigateTo(d.id)}
                    className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-semibold transition ${
                      idx === chain.length - 1
                        ? 'bg-n8n-400 text-neutral-900'
                        : 'text-rock-200 hover:bg-rock-800 hover:text-rock-0'
                    }`}
                  >
                    <span className="text-[9.5px] font-bold opacity-80">L{d.level}</span>
                    <span className="max-w-[180px] truncate">{d.name}</span>
                  </button>
                </div>
              ))}
            </div>
          );
        })()}

        <FloatingNav
          diagrams={landscape.diagrams}
          activeDiagram={activeDiagram}
          allObjects={landscape.objects}
          drafts={landscape.drafts}
          activeDraftId={landscape.activeDraftId}
          teams={landscape.teams}
          canGoBack={navigation.canGoBack}
          canGoForward={navigation.canGoForward}
          canUndo={store.canUndo}
          canRedo={store.canRedo}
          filters={filters}
          activeFlowId={activeFlowId}
          activeFlowStepIndex={activeFlowStepIndex}
          libraryOpen={overlays.libraryOpen}
          allActive={allActive}
          darkMode={theme.darkMode}
          validationErrorCount={graphValidation.errors.length}
          onToggleLibrary={toggleLibrary}
          onToggleAllActive={() => actions.setAllSvgStates(allActive ? 'off' : 'active')}
          onToggleDarkMode={theme.toggleDarkMode}
          onOpenDiagramsPopup={() => overlays.setDiagramsPopupOpen(true)}
          diagramsPopupOpen={overlays.diagramsPopupOpen}
          docsOpen={overlays.docsOpen}
          onOpenDocs={() => {
            overlays.setAiChatOpen(false);
            overlays.openDocs(selectedObject?.svgSlug ?? null);
          }}
          onBack={navigation.goBack}
          onForward={navigation.goForward}
          onUndo={store.undo}
          onRedo={store.redo}
          onSelectDiagram={(id) => actions.navigateTo(id)}
          onCreateDiagram={(name, level) => actions.createDiagram(name, level)}
          onUpdateDiagramMeta={actions.updateDiagramMeta}
          onSelectDraft={actions.selectDraft}
          onCreateDraft={handleCreateDraft}
          onFiltersChange={setFilters}
          onSelectFlow={setActiveFlowId}
          onFlowStepChange={setActiveFlowStepIndex}
          onCreateFlow={actions.createFlow}
          onOpenSearchModal={() => overlays.setSearchModalOpen(true)}
          onOpenShare={() => overlays.setShareModalOpen(true)}
          onOpenExport={() => overlays.setExportModalOpen(true)}
          saveStatus={store.saveStatus}
          onSaveDiagram={() => {
            void handleSaveDiagram();
          }}
          onOpenShortcuts={() => overlays.setShortcutsModalOpen(true)}
          onOpenMcp={() => overlays.setMcpModalOpen(true)}
          onLoadSample={actions.loadSample}
          onOpenDemos={() => overlays.setDemosModalOpen(true)}
          onOpenAiHead={handleOpenAiHead}
          hasAiGuide={Boolean(
            aiGeneratedArch &&
              (activeDiagram.id === aiGeneratedArch.diagram.id ||
                aiGeneratedArch.subDiagrams?.some((d) => d.id === activeDiagram.id))
          )}
          aiChatOpen={overlays.aiChatOpen}
          onToggleAiChat={handleToggleAiChat}
        />

        <BottomToolbar
          zoom={viewport.zoom}
          commentMode={commentMode}
          onZoomIn={viewport.zoomIn}
          onZoomOut={viewport.zoomOut}
          onZoomReset={viewport.resetZoom}
          onAddObject={(kind) =>
            actions.addObjectToDiagram(500 + activeDiagram.placements.length * 26, 290, kind)
          }
          onToggleCommentMode={() => setCommentMode((v) => !v)}
          libraryOpen={overlays.libraryOpen}
          onToggleLibrary={toggleLibrary}
          validationErrorCount={graphValidation.errors.length}
          onExecuteWorkflow={() => simulation.runSimulation()}
          simLabOpen={overlays.simLabOpen}
        />

        <ComponentLibraryDrawer
          open={overlays.libraryOpen}
          onClose={() => overlays.setLibraryOpen(false)}
          onAddNode={actions.addSvgNode}
          onSetAllStates={actions.setAllSvgStates}
          validationErrors={graphValidation.errors}
          svgNodeCount={
            activeDiagram.placements.filter((p) =>
              landscape.objects.some((o) => o.id === p.objectId && o.svgSlug)
            ).length
          }
        />

        {selectedObject || selectedConnection ? (
          <ObjectInspector
            allObjects={landscape.objects}
            allConnections={landscape.connections}
            allDiagrams={landscape.diagrams}
            teams={landscape.teams}
            selectedObject={selectedObject}
            selectedConnection={selectedConnection}
            onClose={selection.clearSelection}
            onUpdateObject={actions.updateObject}
            onDeleteObject={actions.deleteModelObject}
            onUpdateConnection={actions.updateConnection}
            onFlipConnection={actions.flipConnection}
            onDeleteConnection={actions.deleteConnection}
            onOpenDiagram={(id) => actions.navigateTo(id)}
            onZoomIntoObject={actions.zoomIntoObject}
            onOpenDocs={(slug) => overlays.openDocs(slug)}
          />
        ) : null}

        <ToolDocsDrawer
          open={overlays.docsOpen}
          initialSlug={overlays.docsInitialSlug}
          onOpen={() => {
            overlays.setAiChatOpen(false);
            overlays.openDocs(selectedObject?.svgSlug ?? null);
          }}
          onClose={() => overlays.setDocsOpen(false)}
        />

        <AiChatDrawer
          open={overlays.aiChatOpen && isSignedIn()}
          scopeId={chatScopeId}
          activeDiagram={activeDiagram}
          allObjects={landscape.objects}
          allConnections={landscape.connections}
          simResult={simulation.simResult}
          onClose={() => overlays.setAiChatOpen(false)}
        />

        <WhiteboardNoteDrawer
          open={overlays.noteOpen}
          onOpen={() => {
            overlays.setLibraryOpen(false);
            overlays.setSimLabOpen(false);
            overlays.setAiChatOpen(false);
            selection.clearSelection();
            overlays.setNoteOpen(true);
          }}
          onClose={() => overlays.setNoteOpen(false)}
        />

        <SimulationLabDrawer
          open={overlays.simLabOpen}
          scenarioId={simulation.simScenario}
          totalUsers={simulation.simUsers}
          requestProfile={simulation.simProfile}
          allObjects={landscape.objects}
          validationErrors={graphValidation.errors}
          result={simulation.simResult}
          onClose={() => overlays.setSimLabOpen(false)}
          onScenarioChange={simulation.setSimScenario}
          onUsersChange={simulation.setSimUsers}
          onRequestProfileChange={simulation.setSimProfile}
          onRunTest={(sc, users, prof) => simulation.runSimulation(sc, users, undefined, prof)}
          onLoadProdTemplate={actions.loadProdTemplate}
          onSelectNode={(id) => selection.selectObject(id)}
          onSelectEdge={(edgeId) => selection.selectConnection(edgeId)}
          onApplyFix={actions.applyAuditFix}
        />
      </div>

      <DiagramsPopup
        open={overlays.diagramsPopupOpen}
        diagrams={landscape.diagrams}
        activeDiagramId={activeDiagram.id}
        objects={landscape.objects}
        connections={landscape.connections}
        onClose={() => overlays.setDiagramsPopupOpen(false)}
        onOpenDiagram={(id, flowId) => actions.navigateTo(id, flowId)}
        onCreateDiagram={(name) => actions.createDiagram(name, 1)}
        onTogglePinDiagram={actions.togglePinDiagram}
        onDeleteDiagram={actions.deleteDiagram}
      />

      <SearchModal
        open={overlays.searchModalOpen}
        landscape={landscape}
        onClose={() => overlays.setSearchModalOpen(false)}
        onOpenDiagram={(id) => actions.navigateTo(id)}
        onSelectObject={(obj) => {
          const diag = landscape.diagrams.find((d) =>
            d.placements.some((p) => p.objectId === obj.id)
          );
          if (diag) actions.navigateTo(diag.id);
          selection.setSelectedObjectId(obj.id);
        }}
      />

      <PromptModal
        open={overlays.promptModalOpen}
        onClose={() => overlays.setPromptModalOpen(false)}
        onSubmit={(text) =>
          actions.addObjectToDiagram(
            260 + (activeDiagram.placements.length % 3) * 260,
            240 + Math.floor(activeDiagram.placements.length / 3) * 160,
            'system',
            text.slice(0, 32)
          )
        }
        onLoadSample={actions.loadSample}
      />

      <ShareModal
        open={overlays.shareModalOpen}
        diagram={activeDiagram}
        onClose={() => overlays.setShareModalOpen(false)}
      />

      <ExportModal
        open={overlays.exportModalOpen}
        diagram={activeDiagram}
        onClose={() => overlays.setExportModalOpen(false)}
        onExportJson={actions.exportJson}
        onExportSvg={actions.exportSvg}
      />

      <ShortcutsModal
        open={overlays.shortcutsModalOpen}
        onClose={() => overlays.setShortcutsModalOpen(false)}
      />

      <McpModal open={overlays.mcpModalOpen} onClose={() => overlays.setMcpModalOpen(false)} />

      <AiArchitectModal
        open={overlays.aiModalOpen && isSignedIn()}
        activeArchitecture={aiGeneratedArch}
        onClose={() => overlays.setAiModalOpen(false)}
        onOpenGenerated={handleOpenGeneratedArchitecture}
      />

      <DemoWorkflowsModal
        open={overlays.demosModalOpen}
        onClose={() => overlays.setDemosModalOpen(false)}
        onOpenDemo={handleOpenDemoWorkflow}
      />

      <SignInToSaveModal
        open={overlays.signInModalOpen}
        reason={signInReason}
        diagramName={activeDiagram.name}
        onClose={() => overlays.setSignInModalOpen(false)}
        onLogin={() => redirectToAuthForSave('login')}
        onSignup={() => redirectToAuthForSave('signup')}
      />

      {saveToast && (
        <div
          role="status"
          data-testid="save-toast"
          className={`fixed right-4 bottom-20 z-50 px-3.5 py-2 rounded-lg border shadow-lg text-xs font-medium ${
            saveToast.tone === 'err'
              ? 'bg-red-50 dark:bg-red-950/90 border-red-300 dark:border-red-700 text-red-700 dark:text-red-200'
              : 'bg-rock-925 border-rock-700 text-rock-0'
          }`}
        >
          {saveToast.text}
        </div>
      )}
    </div>
  );
}

export default App;
