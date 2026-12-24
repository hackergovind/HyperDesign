import type { Diagram, ModelConnection, ModelObject } from '../../types';

export function filterL1Diagrams(diagrams: Diagram[], activeDiagramId: string, selectedId: string | null) {
  const mainL1 = diagrams.filter((d) => d.level === 1 && !d.parentObjectId);
  const activeSelection =
    mainL1.find((d) => d.id === selectedId) ??
    mainL1.find((d) => d.id === activeDiagramId) ??
    mainL1[0] ??
    null;
  return { mainL1, activeSelection };
}

export function filterDiagramsByQuery(diagrams: Diagram[], query: string): Diagram[] {
  const q = query.trim().toLowerCase();
  if (!q) return diagrams;
  return diagrams.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.domain.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q)
  );
}

export function summarizeDiagram(
  diagrams: Diagram[],
  objects: ModelObject[],
  connections: ModelConnection[],
  selection: Diagram | null
) {
  const placedIds = new Set(selection?.placements.map((p) => p.objectId) ?? []);
  const diagramObjects = objects.filter((o) => placedIds.has(o.id));
  const diagramConnections = connections.filter(
    (c) => placedIds.has(c.sourceId) && placedIds.has(c.targetId)
  );
  const nestedChildCount = diagrams.filter(
    (d) => d.parentObjectId && placedIds.has(d.parentObjectId)
  ).length;
  const openComments = selection?.comments.filter((c) => !c.resolved).length ?? 0;
  return { diagramObjects, diagramConnections, nestedChildCount, openComments };
}
