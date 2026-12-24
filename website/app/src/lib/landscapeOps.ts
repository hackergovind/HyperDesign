import type { Diagram, LandscapeState, ModelConnection, ModelObject } from '../types';
import { createHistoryEntry } from './factories';

export const patchDiagram = (
  state: LandscapeState,
  diagramId: string,
  fn: (diagram: Diagram) => Diagram
): LandscapeState => ({
  ...state,
  diagrams: state.diagrams.map((d) => (d.id === diagramId ? fn(d) : d)),
});

export const patchObject = (
  state: LandscapeState,
  objectId: string,
  fn: (obj: ModelObject) => ModelObject
): LandscapeState => ({
  ...state,
  objects: state.objects.map((o) => (o.id === objectId ? fn(o) : o)),
});

export const patchConnection = (
  state: LandscapeState,
  connId: string,
  fn: (conn: ModelConnection) => ModelConnection
): LandscapeState => ({
  ...state,
  connections: state.connections.map((c) => (c.id === connId ? fn(c) : c)),
});

export const appendHistory = (
  state: LandscapeState,
  entry: LandscapeState['history'][number]
): LandscapeState => ({
  ...state,
  history: [entry, ...state.history.slice(0, 49)],
});

export const withLog = (state: LandscapeState, action: string, target: string): LandscapeState =>
  appendHistory(state, createHistoryEntry(action, target));
