import { useRef, useState } from 'react';
import { validateDiagramGraph } from '../data/svgRegistry';
import { EMPTY_FILTERS } from '../lib/filters';
import type { ActiveFilters, ModelObject } from '../types';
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
import { ShortcutsModal } from '../features/modals/ShortcutsModal';
import { McpModal } from '../features/modals/McpModal';

export function App() {
  const store = useLandscapeStore();
  const { landscape } = store;
  const theme = useTheme();

  const [filters, setFilters] = useState<ActiveFilters>(EMPTY_FILTERS);
  const [activeFlowId, setActiveFlowId] = useState<string | null>(null);
  const [activeFlowStepIndex, setActiveFlowStepIndex] = useState<number | null>(null);
  const [commentMode, setCommentMode] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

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
    if (!overlays.libraryOpen) selection.clearSelection();
    overlays.setLibraryOpen(!overlays.libraryOpen);
  };

  useKeyboardShortcuts({
    onToggleSearch: () => overlays.setSearchModalOpen((v) => !v),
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
    <div className="w-screen h-screen bg-[var(--canvas-bg)] text-rock-100 overflow-hidden relative">
      <div className="w-full h-full pt-14 pl-14 relative overflow-hidden">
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
          onSelectObject={selection.selectObject}
          onSelectConnection={selection.selectConnection}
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
          onLoadSample={actions.loadSample}
          onDropSvgNode={(entry, x, y) => actions.addSvgNode(entry, { x, y }, true)}
          invalidEdgeIds={graphValidation.invalidEdgeIds}
          simResult={simulation.simResult}
        />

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
          onBack={navigation.goBack}
          onForward={navigation.goForward}
          onUndo={store.undo}
          onRedo={store.redo}
          onSelectDiagram={(id) => actions.navigateTo(id)}
          onCreateDiagram={(name, level) => actions.createDiagram(name, level)}
          onUpdateDiagramMeta={actions.updateDiagramMeta}
          onSelectDraft={actions.selectDraft}
          onCreateDraft={actions.createDraftItem}
          onFiltersChange={setFilters}
          onSelectFlow={setActiveFlowId}
          onFlowStepChange={setActiveFlowStepIndex}
          onCreateFlow={actions.createFlow}
          onOpenSearchModal={() => overlays.setSearchModalOpen(true)}
          onOpenShare={() => overlays.setShareModalOpen(true)}
          onOpenExport={() => overlays.setExportModalOpen(true)}
          onOpenShortcuts={() => overlays.setShortcutsModalOpen(true)}
          onOpenMcp={() => overlays.setMcpModalOpen(true)}
          onLoadSample={actions.loadSample}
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
          onOpenPrompt={() => overlays.setPromptModalOpen(true)}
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
          onOpen={() => overlays.openDocs(selectedObject?.svgSlug ?? null)}
          onClose={() => overlays.setDocsOpen(false)}
        />

        <WhiteboardNoteDrawer
          open={overlays.noteOpen}
          onOpen={() => {
            overlays.setLibraryOpen(false);
            overlays.setSimLabOpen(false);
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
          result={simulation.simResult}
          onClose={() => overlays.setSimLabOpen(false)}
          onScenarioChange={simulation.setSimScenario}
          onUsersChange={simulation.setSimUsers}
          onRequestProfileChange={simulation.setSimProfile}
          onRunTest={(sc, users, prof) => simulation.runSimulation(sc, users, undefined, prof)}
          onLoadProdTemplate={actions.loadProdTemplate}
          onSelectNode={(id) => selection.selectObject(id)}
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
    </div>
  );
}

export default App;
