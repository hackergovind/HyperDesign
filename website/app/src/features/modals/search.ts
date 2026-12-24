import type { ModelObject } from '../../types';
import type { LandscapeState } from '../../types';

export function searchLandscape(landscape: LandscapeState, query: string) {
  const q = query.toLowerCase();
  const diagrams = landscape.diagrams.filter((d) => d.name.toLowerCase().includes(q));
  const objects = landscape.objects.filter(
    (o: ModelObject) =>
      o.name.toLowerCase().includes(q) ||
      o.kind.toLowerCase().includes(q) ||
      o.tags.some((t) => t.toLowerCase().includes(q)) ||
      o.technology.some((t) => t.toLowerCase().includes(q))
  );
  return { diagrams, objects };
}
