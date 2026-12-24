import type { SvgRegistryEntry } from '../../data/svgRegistry';

export type LibraryGroup = 'all' | 'system-design' | 'dsa' | 'ai-ml';
export type LibraryModeFilter = 'all' | 'executable' | 'design_only';

export function filterLibraryNodes(
  nodes: SvgRegistryEntry[],
  query: string,
  group: LibraryGroup,
  modeFilter: LibraryModeFilter
): SvgRegistryEntry[] {
  const t = query.trim().toLowerCase();
  return nodes.filter((n) => {
    if (group !== 'all' && n.group !== group) return false;
    if (modeFilter !== 'all' && n.mode !== modeFilter) return false;
    if (!t) return true;
    return (
      n.name.toLowerCase().includes(t) ||
      n.slug.toLowerCase().includes(t) ||
      n.categoryLabel.toLowerCase().includes(t) ||
      n.subtitle.toLowerCase().includes(t) ||
      n.ports.inputs.some((p) => p.dataType.includes(t)) ||
      n.ports.outputs.some((p) => p.dataType.includes(t))
    );
  });
}

export function countLibraryGroups(nodes: SvgRegistryEntry[]) {
  return {
    all: nodes.length,
    sd: nodes.filter((n) => n.group === 'system-design').length,
    dsa: nodes.filter((n) => n.group === 'dsa').length,
    ai: nodes.filter((n) => n.group === 'ai-ml').length,
  };
}
