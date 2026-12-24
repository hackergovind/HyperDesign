export type BoardTool = 'pen' | 'highlighter' | 'arrow' | 'rect' | 'circle' | 'eraser' | 'sticky' | 'text';

export type DrawTool = 'pen' | 'highlighter' | 'arrow' | 'rect' | 'circle' | 'eraser';

export interface Point {
  x: number;
  y: number;
}

export interface DrawElement {
  id: string;
  tool: DrawTool;
  color: string;
  size: number;
  points: Point[];
}

export interface StickyItem {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
}

export interface TextItem {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
}

export interface BoardSnapshot {
  elements: DrawElement[];
  stickies: StickyItem[];
  texts: TextItem[];
}

export interface StickyDrag {
  id: string;
  startX: number;
  startY: number;
  origX: number;
  origY: number;
}

export const BOARD_STORAGE_KEY = 'system-design-whiteboard-note-v1';
export const BOARD_THEME_KEY = 'sds-whiteboard-theme';

export const BOARD_COLORS = ['#1f2937', '#ef4444', '#22c55e', '#3b82f6', '#9e6199', '#a3b800'];

export const STICKY_COLORS = ['#fef08a', '#fed7aa', '#bbf7d0', '#bfdbfe', '#f5d0fe'];

export const BRUSH_SIZES = [2, 4, 8];
