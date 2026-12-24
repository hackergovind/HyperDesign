import type { ToolDoc } from '../data/toolDocs';
import type { SvgRegistryEntry } from '../data/svgRegistry';
import type { NodeVisualMeta } from '../sushi/icons/nodeVisual';
import type { ModelObject } from '../types';

export function objectToNodeMeta(obj: ModelObject): NodeVisualMeta {
  return {
    slug: obj.svgSlug,
    name: obj.name,
    subtitle: obj.description,
    category: obj.registryCategory,
    group: obj.registryGroup,
    accent: obj.accentColor,
    mode: obj.nodeMode,
    inPort: obj.inPortType,
    outPort: obj.outPortType,
  };
}

export function registryEntryToNodeMeta(entry: SvgRegistryEntry): NodeVisualMeta {
  return {
    slug: entry.slug,
    name: entry.name,
    subtitle: entry.subtitle,
    category: entry.categoryLabel,
    group: entry.group,
    accent: entry.accent,
    mode: entry.mode,
  };
}

export function docToNodeMeta(doc: ToolDoc): NodeVisualMeta {
  return {
    slug: doc.slug,
    name: doc.name,
    subtitle: doc.theory,
    category: doc.categoryLabel,
    group: doc.group,
    mode: doc.mode,
    inPort: doc.inputPort,
    outPort: doc.outputPort,
  };
}
