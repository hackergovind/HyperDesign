import { KIND_MAP } from '../data/catalog';
import type { Diagram, LandscapeState, ModelObject } from '../types';
import { downloadBlob } from './download';

export function buildDiagramSvg(diagram: Diagram, objects: ModelObject[]): string {
  const placed = diagram.placements
    .map((p) => ({ p, o: objects.find((obj) => obj.id === p.objectId) }))
    .filter((x): x is { p: Diagram['placements'][number]; o: ModelObject } => Boolean(x.o));
  const width = 1280;
  const height = 720;
  const rects = placed
    .map(({ p, o }) => {
      const meta = KIND_MAP[o.kind];
      return `<g transform="translate(${p.x},${p.y})">
          <rect width="${p.width}" height="${p.height}" rx="12" fill="#161717" stroke="${meta.border}" stroke-width="2"/>
          <text x="14" y="26" fill="${meta.accent}" font-family="sans-serif" font-size="11" font-weight="700">${meta.label.toUpperCase()}</text>
          <text x="14" y="52" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="600">${o.name}</text>
          <text x="14" y="74" fill="#adb3b3" font-family="sans-serif" font-size="11">${o.technology.join(', ')}</text>
        </g>`;
    })
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="#1f2121"/>
      ${rects}
    </svg>`;
}

export const svgExportFileName = (diagram: Diagram) =>
  `${diagram.name.toLowerCase().replace(/\s+/g, '-')}.svg`;

export const exportDiagramSvg = (diagram: Diagram, objects: ModelObject[]) =>
  downloadBlob(new Blob([buildDiagramSvg(diagram, objects)], { type: 'image/svg+xml' }), svgExportFileName(diagram));

export const exportLandscapeJson = (landscape: LandscapeState) =>
  downloadBlob(
    new Blob([JSON.stringify(landscape, null, 2)], { type: 'application/json' }),
    `${landscape.name.toLowerCase()}-landscape.json`
  );
