import { TOOL_DOCS, type ToolDoc } from '../../data/toolDocs';

export type DocsGroupFilter = 'all' | 'system-design' | 'ai-ml' | 'dsa';

export function countDocGroups() {
  return {
    all: TOOL_DOCS.length,
    sd: TOOL_DOCS.filter((d) => d.group === 'system-design').length,
    ai: TOOL_DOCS.filter((d) => d.group === 'ai-ml').length,
    dsa: TOOL_DOCS.filter((d) => d.group === 'dsa').length,
  };
}

export function filterToolDocs(query: string, group: DocsGroupFilter): ToolDoc[] {
  const q = query.trim().toLowerCase();
  return TOOL_DOCS.filter((d) => {
    if (group !== 'all' && d.group !== group) return false;
    if (!q) return true;
    return (
      d.name.toLowerCase().includes(q) ||
      d.slug.toLowerCase().includes(q) ||
      d.categoryLabel.toLowerCase().includes(q) ||
      d.theory.toLowerCase().includes(q)
    );
  });
}
