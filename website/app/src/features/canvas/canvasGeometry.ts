import type { DiagramPlacement } from '../../types';
import type { Point } from './canvasTypes';

// Compute intersection point of a ray from rect center toward (tx, ty) with the rect border
export function rectEdgePoint(p: DiagramPlacement, tx: number, ty: number): Point {
  const cx = p.x + p.width / 2;
  const cy = p.y + p.height / 2;
  const dx = tx - cx;
  const dy = ty - cy;
  if (dx === 0 && dy === 0) return { x: cx, y: cy };
  const hw = p.width / 2 + 4;
  const hh = p.height / 2 + 4;
  const sx = Math.abs(dx) > 0 ? hw / Math.abs(dx) : Infinity;
  const sy = Math.abs(dy) > 0 ? hh / Math.abs(dy) : Infinity;
  const scale = Math.min(sx, sy);
  return { x: cx + dx * scale, y: cy + dy * scale };
}

export interface BezierPath {
  start: Point;
  end: Point;
  pathD: string;
  labelX: number;
  labelY: number;
}

// n8n-style smooth horizontal/vertical Bezier path between nodes
export function n8nBezierPath(
  srcP: DiagramPlacement,
  tgtP: DiagramPlacement,
  srcIsTile = false,
  tgtIsTile = false
): BezierPath {
  const srcCx = srcP.x + srcP.width / 2;
  const srcCy = srcIsTile ? srcP.y + 44 : srcP.y + srcP.height / 2;
  const tgtCx = tgtP.x + tgtP.width / 2;
  const tgtCy = tgtIsTile ? tgtP.y + 44 : tgtP.y + tgtP.height / 2;
  const srcHalfW = srcIsTile ? 44 : srcP.width / 2;
  const tgtHalfW = tgtIsTile ? 44 : tgtP.width / 2;
  const dx = tgtCx - srcCx;
  const dy = tgtCy - srcCy;

  if (Math.abs(dx) >= Math.abs(dy) * 0.6) {
    const goRight = dx >= 0;
    const startX = goRight ? srcCx + srcHalfW : srcCx - srcHalfW;
    const startY = srcCy;
    const endX = goRight ? tgtCx - tgtHalfW : tgtCx + tgtHalfW;
    const endY = tgtCy;
    const handle = Math.max(52, Math.abs(endX - startX) * 0.45);
    const cp1x = startX + (goRight ? handle : -handle);
    const cp2x = endX + (goRight ? -handle : handle);
    return {
      start: { x: startX, y: startY },
      end: { x: endX, y: endY },
      pathD: `M ${startX} ${startY} C ${cp1x} ${startY}, ${cp2x} ${endY}, ${endX} ${endY}`,
      labelX: 0.125 * startX + 0.375 * cp1x + 0.375 * cp2x + 0.125 * endX,
      labelY: (startY + endY) / 2,
    };
  }

  const goDown = dy >= 0;
  const startX = srcCx;
  const startY = goDown ? srcP.y + (srcIsTile ? 120 : srcP.height) : srcP.y;
  const endX = tgtCx;
  const endY = goDown ? tgtP.y : tgtP.y + (tgtIsTile ? 120 : tgtP.height);
  const handle = Math.max(48, Math.abs(endY - startY) * 0.45);
  const cp1y = startY + (goDown ? handle : -handle);
  const cp2y = endY + (goDown ? -handle : handle);
  return {
    start: { x: startX, y: startY },
    end: { x: endX, y: endY },
    pathD: `M ${startX} ${startY} C ${startX} ${cp1y}, ${endX} ${cp2y}, ${endX} ${endY}`,
    labelX: (startX + endX) / 2,
    labelY: 0.125 * startY + 0.375 * cp1y + 0.375 * cp2y + 0.125 * endY,
  };
}
