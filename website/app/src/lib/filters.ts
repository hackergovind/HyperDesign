import type { ActiveFilters, ModelObject } from '../types';
import { unique } from './arrays';

export const EMPTY_FILTERS: ActiveFilters = {
  query: '',
  tags: [],
  technologies: [],
  statuses: [],
  teamIds: [],
};

export const countActiveFilters = (filters: ActiveFilters): number =>
  (filters.query ? 1 : 0) +
  filters.tags.length +
  filters.technologies.length +
  filters.statuses.length +
  filters.teamIds.length;

export const hasActiveFilters = (filters: ActiveFilters): boolean =>
  Boolean(filters.query.trim()) ||
  filters.tags.length > 0 ||
  filters.technologies.length > 0 ||
  filters.statuses.length > 0 ||
  filters.teamIds.length > 0;

export function objectMatchesFilters(obj: ModelObject, filters: ActiveFilters): boolean {
  if (!hasActiveFilters(filters)) return true;
  const query = filters.query.trim().toLowerCase();
  if (query) {
    const hit =
      obj.name.toLowerCase().includes(query) ||
      obj.kind.toLowerCase().includes(query) ||
      obj.description.toLowerCase().includes(query) ||
      obj.tags.some((t) => t.toLowerCase().includes(query)) ||
      obj.technology.some((t) => t.toLowerCase().includes(query));
    if (!hit) return false;
  }
  if (filters.tags.length > 0 && !filters.tags.some((t) => obj.tags.includes(t))) return false;
  if (filters.technologies.length > 0 && !filters.technologies.some((t) => obj.technology.includes(t)))
    return false;
  if (filters.statuses.length > 0 && !filters.statuses.includes(obj.status)) return false;
  if (filters.teamIds.length > 0 && (!obj.teamId || !filters.teamIds.includes(obj.teamId)))
    return false;
  return true;
}

export const collectAllTags = (objects: ModelObject[]): string[] =>
  unique(objects.flatMap((o) => o.tags));

export const collectAllTechs = (objects: ModelObject[]): string[] =>
  unique(objects.flatMap((o) => o.technology));
