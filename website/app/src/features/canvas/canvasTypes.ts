export interface Point {
  x: number;
  y: number;
}

export interface DragPan {
  startX: number;
  startY: number;
  origX: number;
  origY: number;
}

export interface DragNode {
  id: string;
  startX: number;
  startY: number;
  origX: number;
  origY: number;
}

export interface ResizeNode {
  id: string;
  startX: number;
  startY: number;
  origW: number;
  origH: number;
}

export interface ConnectingFrom {
  sourceId: string;
  mouseX: number;
  mouseY: number;
}

export type ContextMenuState =
  | { type: 'canvas'; screenX: number; screenY: number; canvasX: number; canvasY: number }
  | { type: 'node'; screenX: number; screenY: number; objectId: string }
  | { type: 'connection'; screenX: number; screenY: number; connId: string }
  | null;
