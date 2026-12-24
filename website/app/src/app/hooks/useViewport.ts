import { useState, type Dispatch, type SetStateAction } from 'react';

export interface ViewportState {
  zoom: number;
  setZoom: Dispatch<SetStateAction<number>>;
  pan: { x: number; y: number };
  setPan: Dispatch<SetStateAction<{ x: number; y: number }>>;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
  onWheelZoom: (deltaY: number) => void;
}

export function useViewport(): ViewportState {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const zoomIn = () => setZoom((z) => Math.min(2, Number((z + 0.1).toFixed(2))));
  const zoomOut = () => setZoom((z) => Math.max(0.25, Number((z - 0.1).toFixed(2))));
  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };
  const onWheelZoom = (deltaY: number) =>
    setZoom((z) => Math.min(2, Math.max(0.25, Number((z - deltaY * 0.001).toFixed(2)))));

  return { zoom, setZoom, pan, setPan, zoomIn, zoomOut, resetZoom, onWheelZoom };
}
