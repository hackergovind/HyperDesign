import type { Dispatch, SetStateAction } from 'react';
import { SAMPLE_LANDSCAPE_PATCH } from '../../data/catalog';
import type { SvgRegistryEntry } from '../../data/svgRegistry';
import { buildProductionTemplate } from '../../simulation/engine';
import type {
  ActiveFilters,
  C4Level,
  Diagram,
  LandscapeState,
  ModelConnection,
  ModelObject,
  NodeSimConfig,
  ObjectKind,
  SvgRuntimeState,
} from '../../types';
import { exportDiagramSvg, exportLandscapeJson } from '../../lib/exportSvg';
import {
  createChildDiagram,
  createComment,
  createConnection,
  createDiagram as buildDiagram,
  createDraft,
  createFlow as buildFlow,
  createModelObject,
  createObjectPlacement,
  createReply,
  createSvgNodeObject,
  createSvgNodePlacement,
} from '../../lib/factories';
import { patchConnection, patchDiagram } from '../../lib/landscapeOps';
import { nowLabel } from '../../lib/time';
import type { LandscapeStore } from './useLandscapeStore';
import type { NavigationState } from './useNavigation';
import type { SimulationState } from './useSimulation';
import type { ViewportState } from './useViewport';

export interface EditorActionDeps {
  landscape: LandscapeState;
  activeDiagram: Diagram;
  store: LandscapeStore;
  navigation: NavigationState;
  viewport: ViewportState;
  simulation: SimulationState;
  setSelectedObjectId: Dispatch<SetStateAction<string | null>>;
  setSelectedConnectionId: Dispatch<SetStateAction<string | null>>;
  setLibraryOpen: Dispatch<SetStateAction<boolean>>;
  setCommentMode: Dispatch<SetStateAction<boolean>>;
  setFilters: Dispatch<SetStateAction<ActiveFilters>>;
  setActiveFlowId: Dispatch<SetStateAction<string | null>>;
  setActiveFlowStepIndex: Dispatch<SetStateAction<number | null>>;
}

export function useEditorActions(deps: EditorActionDeps) {
  const {
    landscape,
    activeDiagram,
    store,
    navigation,
    viewport,
    simulation,
    setSelectedObjectId,
    setSelectedConnectionId,
    setLibraryOpen,
    setCommentMode,
    setFilters,
    setActiveFlowId,
    setActiveFlowStepIndex,
  } = deps;
  const { commit, replaceWithUndo, setLandscape } = store;

  const navigateTo = (nextDiagramId: string, flowId?: string) => {
    navigation.navigateTo(nextDiagramId);
    setSelectedObjectId(null);
    setSelectedConnectionId(null);
    setActiveFlowId(flowId ?? null);
    setActiveFlowStepIndex(flowId ? 0 : null);
  };

  const addObjectToDiagram = (
    x: number,
    y: number,
    kind: ObjectKind = 'system',
    customName?: string
  ) => {
    const newObj = createModelObject(kind, customName);
    commit(
      (s) => ({
        ...patchDiagram(s, activeDiagram.id, (d) => ({
          ...d,
          placements: [...d.placements, createObjectPlacement(newObj.id, x, y, kind)],
        })),
        objects: [...s.objects, newObj],
      }),
      { action: 'added object', target: newObj.name }
    );
    setSelectedObjectId(newObj.id);
    setSelectedConnectionId(null);
    setLibraryOpen(false);
  };

  const addSvgNode = (
    entry: SvgRegistryEntry,
    coords?: { x: number; y: number },
    keepLibraryOpen = false
  ) => {
    const newObj = createSvgNodeObject(entry);
    const count = activeDiagram.placements.length;
    const x = coords ? coords.x : 180 + (count % 4) * 200;
    const y = coords ? coords.y : 120 + Math.floor(count / 4) * 168;
    commit(
      (s) => ({
        ...patchDiagram(s, activeDiagram.id, (d) => ({
          ...d,
          placements: [...d.placements, createSvgNodePlacement(newObj.id, x, y)],
        })),
        objects: [...s.objects, newObj],
      }),
      { action: 'added SVG node', target: entry.name }
    );
    if (keepLibraryOpen) {
      setSelectedObjectId(null);
      setSelectedConnectionId(null);
    } else {
      setSelectedObjectId(newObj.id);
      setSelectedConnectionId(null);
      setLibraryOpen(false);
    }
  };

  const setAllSvgStates = (state: SvgRuntimeState) => {
    const placedIds = new Set(activeDiagram.placements.map((p) => p.objectId));
    commit(
      (s) => ({
        ...s,
        objects: s.objects.map((o) =>
          placedIds.has(o.id) && o.svgSlug ? { ...o, runtimeState: state } : o
        ),
      }),
      { action: `set SVG nodes ${state}`, target: activeDiagram.name }
    );
  };

  const removeFromActiveDiagram = (objectId: string) => {
    const obj = landscape.objects.find((o) => o.id === objectId);
    commit(
      (s) =>
        patchDiagram(s, activeDiagram.id, (d) => ({
          ...d,
          placements: d.placements.filter((p) => p.objectId !== objectId),
        })),
      obj ? { action: 'removed from diagram', target: obj.name } : undefined
    );
    setSelectedObjectId(null);
  };

  const deleteModelObject = (objectId: string) => {
    const obj = landscape.objects.find((o) => o.id === objectId);
    commit(
      (s) => ({
        ...s,
        objects: s.objects.filter((o) => o.id !== objectId),
        connections: s.connections.filter(
          (c) => c.sourceId !== objectId && c.targetId !== objectId
        ),
        diagrams: s.diagrams.map((d) => ({
          ...d,
          placements: d.placements.filter((p) => p.objectId !== objectId),
        })),
      }),
      obj ? { action: 'deleted object', target: obj.name } : undefined
    );
    setSelectedObjectId(null);
  };

  const movePlacement = (objectId: string, x: number, y: number) =>
    setLandscape((s) =>
      patchDiagram(s, activeDiagram.id, (d) => ({
        ...d,
        placements: d.placements.map((p) => (p.objectId === objectId ? { ...p, x, y } : p)),
      }))
    );

  const resizePlacement = (objectId: string, width: number, height: number) =>
    setLandscape((s) =>
      patchDiagram(s, activeDiagram.id, (d) => ({
        ...d,
        placements: d.placements.map((p) =>
          p.objectId === objectId ? { ...p, width, height } : p
        ),
      }))
    );

  const createConnectionEdge = (sourceId: string, targetId: string) => {
    const conn = createConnection(sourceId, targetId);
    commit((s) => ({ ...s, connections: [...s.connections, conn] }), {
      action: 'created connection',
      target: 'Uses',
    });
    setSelectedConnectionId(conn.id);
    setSelectedObjectId(null);
  };

  const flipConnection = (connId: string) =>
    commit((s) =>
      patchConnection(s, connId, (c) => ({ ...c, sourceId: c.targetId, targetId: c.sourceId }))
    );

  const deleteConnection = (connId: string) => {
    commit(
      (s) => ({ ...s, connections: s.connections.filter((c) => c.id !== connId) }),
      { action: 'deleted connection', target: connId }
    );
    setSelectedConnectionId(null);
  };

  const duplicateObject = (objectId: string) => {
    const orig = landscape.objects.find((o) => o.id === objectId);
    const plc = activeDiagram.placements.find((p) => p.objectId === objectId);
    if (!orig || !plc) return;
    addObjectToDiagram(plc.x + 36, plc.y + 36, orig.kind, `${orig.name} Copy`);
  };

  const addComment = (x: number, y: number, text: string) => {
    commit(
      (s) =>
        patchDiagram(s, activeDiagram.id, (d) => ({
          ...d,
          comments: [...d.comments, createComment(x, y, text)],
        })),
      { action: 'commented on', target: activeDiagram.name }
    );
    setCommentMode(false);
  };

  const replyComment = (commentId: string, text: string) =>
    commit((s) =>
      patchDiagram(s, activeDiagram.id, (d) => ({
        ...d,
        comments: d.comments.map((c) =>
          c.id === commentId ? { ...c, replies: [...c.replies, createReply(text)] } : c
        ),
      }))
    );

  const toggleResolveComment = (commentId: string) =>
    commit((s) =>
      patchDiagram(s, activeDiagram.id, (d) => ({
        ...d,
        comments: d.comments.map((c) =>
          c.id === commentId ? { ...c, resolved: !c.resolved } : c
        ),
      }))
    );

  const deleteComment = (commentId: string) =>
    commit((s) =>
      patchDiagram(s, activeDiagram.id, (d) => ({
        ...d,
        comments: d.comments.filter((c) => c.id !== commentId),
      }))
    );

  const zoomIntoObject = (objectId: string) => {
    const existing = landscape.diagrams.find((d) => d.parentObjectId === objectId);
    if (existing) {
      navigateTo(existing.id);
      return;
    }
    const obj = landscape.objects.find((o) => o.id === objectId);
    if (!obj || obj.level >= 3) return;
    const newDiag = createChildDiagram(obj);
    commit((s) => ({ ...s, diagrams: [...s.diagrams, newDiag] }), {
      action: 'created child diagram',
      target: newDiag.name,
    });
    navigateTo(newDiag.id);
  };

  const createDiagram = (name: string, level: C4Level = 1) => {
    const newDiag = buildDiagram(name, level);
    commit((s) => ({ ...s, diagrams: [...s.diagrams, newDiag] }), {
      action: 'created diagram',
      target: name,
    });
    navigateTo(newDiag.id);
  };

  const updateDiagramMeta = (patch: Partial<Diagram>) =>
    commit((s) => patchDiagram(s, activeDiagram.id, (d) => ({ ...d, ...patch })));

  const togglePinDiagram = (id: string) =>
    commit((s) => ({
      ...s,
      diagrams: s.diagrams.map((d) => (d.id === id ? { ...d, pinned: !d.pinned } : d)),
    }));

  const deleteDiagram = (id: string) => {
    const remaining = landscape.diagrams.filter((d) => d.id !== id);
    if (remaining.length === 0) return;
    const nextActive =
      navigation.activeDiagramId === id ? remaining[0].id : navigation.activeDiagramId;
    commit((s) => ({ ...s, diagrams: s.diagrams.filter((d) => d.id !== id) }), {
      action: 'deleted diagram',
      target: landscape.diagrams.find((d) => d.id === id)?.name ?? id,
    });
    navigation.setActiveDiagramId(nextActive);
  };

  const createFlow = (name: string) =>
    commit(
      (s) =>
        patchDiagram(s, activeDiagram.id, (d) => ({
          ...d,
          flows: [...d.flows, buildFlow(name)],
        })),
      { action: 'created flow', target: name }
    );

  const selectDraft = (id: string | null) => setLandscape((s) => ({ ...s, activeDraftId: id }));

  const createDraftItem = (name: string) => {
    const draft = createDraft(name);
    commit(
      (s) => ({ ...s, activeDraftId: draft.id, drafts: [draft, ...s.drafts] }),
      { action: 'created draft', target: name }
    );
  };

  const updateObject = (id: string, patch: Partial<ModelObject>) =>
    commit((s) => ({
      ...s,
      objects: s.objects.map((o) => (o.id === id ? { ...o, ...patch } : o)),
    }));

  const updateConnection = (id: string, patch: Partial<ModelConnection>) =>
    commit((s) => patchConnection(s, id, (c) => ({ ...c, ...patch })));

  const loadSample = () => {
    commit(
      (s) => ({
        ...s,
        ...SAMPLE_LANDSCAPE_PATCH,
      }),
      { action: 'loaded sample', target: 'Blogwoman C4 Architecture (L1 + L2)' }
    );
    navigation.setActiveDiagramId(SAMPLE_LANDSCAPE_PATCH.diagrams[0].id);
    viewport.setZoom(0.95);
    viewport.setPan({ x: 10, y: 10 });
  };

  const loadProdTemplate = () => {
    const tpl = buildProductionTemplate();
    const nextState: LandscapeState = {
      ...landscape,
      objects: [...landscape.objects.filter((o) => !o.id.startsWith('prod-')), ...tpl.objects],
      connections: [
        ...landscape.connections.filter((c) => !c.id.startsWith('pc-')),
        ...tpl.connections,
      ],
      diagrams: landscape.diagrams.map((d) =>
        d.id === activeDiagram.id
          ? { ...d, name: 'Production 10K Stack', placements: tpl.placements }
          : d
      ),
      history: [
        {
          id: `hist-${Date.now()}`,
          actor: 'Kecome',
          action: 'loaded production template',
          target: 'Production 10K Stack',
          timestamp: nowLabel(),
        },
        ...landscape.history.slice(0, 49),
      ],
    };
    replaceWithUndo(nextState);
    viewport.setZoom(0.76);
    viewport.setPan({ x: 20, y: -15 });
    setSelectedObjectId(null);
    setSelectedConnectionId(null);
    simulation.runSimulation(simulation.simScenario, simulation.simUsers, nextState);
  };

  const applyAuditFix = (objectId: string, patch: Partial<NodeSimConfig>) => {
    const nextState: LandscapeState = {
      ...landscape,
      objects: landscape.objects.map((o) =>
        o.id === objectId
          ? {
              ...o,
              simConfig: {
                ...(o.simConfig ?? { capacityRps: 900, replicas: 1, baseLatencyMs: 16 }),
                ...patch,
              },
            }
          : o
      ),
    };
    replaceWithUndo(nextState);
    simulation.runSimulation(simulation.simScenario, simulation.simUsers, nextState);
  };

  return {
    navigateTo,
    addObjectToDiagram,
    addSvgNode,
    setAllSvgStates,
    removeFromActiveDiagram,
    deleteModelObject,
    movePlacement,
    resizePlacement,
    createConnectionEdge,
    flipConnection,
    deleteConnection,
    duplicateObject,
    addComment,
    replyComment,
    toggleResolveComment,
    deleteComment,
    zoomIntoObject,
    createDiagram,
    updateDiagramMeta,
    togglePinDiagram,
    deleteDiagram,
    createFlow,
    selectDraft,
    createDraftItem,
    updateObject,
    updateConnection,
    loadSample,
    loadProdTemplate,
    applyAuditFix,
    exportJson: () => exportLandscapeJson(landscape),
    exportSvg: () => exportDiagramSvg(activeDiagram, landscape.objects),
    setFilters,
    setActiveFlowId,
    setActiveFlowStepIndex,
  };
}
