import { KIND_MAP } from '../data/catalog';
import type { SvgRegistryEntry } from '../data/svgRegistry';
import type {
  C4Level,
  Diagram,
  DiagramComment,
  DiagramFlow,
  DiagramPlacement,
  DraftRecord,
  HistoryEntry,
  ModelConnection,
  ModelObject,
  ObjectKind,
} from '../types';
import { uid } from './id';
import { nowLabel } from './time';

export function createModelObject(kind: ObjectKind, customName?: string): ModelObject {
  const meta = KIND_MAP[kind];
  return {
    id: uid('obj'),
    name: customName ?? `New ${meta.label}`,
    kind,
    level: meta.level,
    description: '',
    status: 'live',
    tags: [],
    technology: [],
    links: [],
    updatedAt: 'Today',
  };
}

export const createObjectPlacement = (
  objectId: string,
  x: number,
  y: number,
  kind: ObjectKind
): DiagramPlacement => {
  const meta = KIND_MAP[kind];
  return { objectId, x, y, width: meta.defaultWidth, height: meta.defaultHeight };
};

export const createSvgNodePlacement = (objectId: string, x: number, y: number): DiagramPlacement => ({
  objectId,
  x,
  y,
  width: 144,
  height: 132,
});

export function createSvgNodeObject(entry: SvgRegistryEntry): ModelObject {
  const kind: ObjectKind =
    entry.category === 'database'
      ? 'database'
      : entry.category === 'storage'
      ? 'bucket'
      : entry.category === 'traffic'
      ? 'api'
      : entry.group === 'ai-ml'
      ? 'bot'
      : 'system';
  return {
    id: `svg-${entry.slug}-${Date.now().toString(36)}`,
    name: entry.name,
    kind,
    level: 2,
    description: entry.subtitle,
    status: 'live',
    tags: [entry.group, entry.category, entry.mode],
    technology: [entry.categoryLabel, entry.mode === 'executable' ? 'Sim' : 'Design-Only'],
    links: [],
    updatedAt: 'Today',
    svgSlug: entry.slug,
    runtimeState: 'active',
    nodeMode: entry.mode,
    inPortType: entry.ports.inputs[0]?.dataType,
    outPortType: entry.ports.outputs[0]?.dataType,
    registryCategory: entry.categoryLabel,
    registryGroup: entry.group,
    accentColor: entry.accent,
  };
}

export const createConnection = (sourceId: string, targetId: string): ModelConnection => ({
  id: `conn-${Date.now()}`,
  sourceId,
  targetId,
  label: 'Uses',
  description: '',
  technology: [],
  direction: 'one-way',
  status: 'live',
  tags: [],
});

export function createDiagram(name: string, level: C4Level, extras: Partial<Diagram> = {}): Diagram {
  return {
    id: `diag-${Date.now()}`,
    name,
    level,
    domain: 'Default domain',
    description: '',
    lastEdited: 'Today',
    placements: [],
    comments: [],
    flows: [],
    ...extras,
  };
}

export function createChildDiagram(obj: ModelObject): Diagram {
  return createDiagram(`${obj.name} — ${obj.level === 1 ? 'Apps' : 'Components'}`, (obj.level + 1) as 2 | 3, {
    parentObjectId: obj.id,
    description: `Drill-down diagram inside ${obj.name}`,
  });
}

export const createDraft = (name: string): DraftRecord => ({
  id: `draft-${Date.now()}`,
  name,
  status: 'open',
  author: 'Kecome',
  createdAt: 'Today',
  description: '',
});

export const createFlow = (name: string): DiagramFlow => ({
  id: `flow-${Date.now()}`,
  name,
  description: '',
  steps: [],
});

export const createComment = (x: number, y: number, text: string): DiagramComment => ({
  id: `cmt-${Date.now()}`,
  x,
  y,
  author: 'Kecome',
  text,
  createdAt: nowLabel(),
  resolved: false,
  replies: [],
});

export const createReply = (text: string) => ({
  id: `rep-${Date.now()}`,
  author: 'Kecome',
  text,
  createdAt: nowLabel(),
});

export const createHistoryEntry = (action: string, target: string): HistoryEntry => ({
  id: uid('hist', 3),
  actor: 'Kecome',
  action,
  target,
  timestamp: nowLabel(),
});
