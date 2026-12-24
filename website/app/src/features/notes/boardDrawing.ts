import type { DrawElement } from './boardTypes';

export function drawElementOnCtx(ctx: CanvasRenderingContext2D, el: DrawElement) {
  if (el.points.length === 0) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (el.tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.lineWidth = el.size * 5;
  } else if (el.tool === 'highlighter') {
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = el.color;
    ctx.lineWidth = el.size * 3.8;
  } else {
    ctx.strokeStyle = el.color;
    ctx.lineWidth = el.size;
  }

  if (el.tool === 'pen' || el.tool === 'highlighter' || el.tool === 'eraser') {
    ctx.beginPath();
    ctx.moveTo(el.points[0].x, el.points[0].y);
    for (let i = 1; i < el.points.length; i++) {
      const p = el.points[i];
      ctx.lineTo(p.x, p.y);
    }
    if (el.points.length === 1) {
      ctx.lineTo(el.points[0].x + 0.1, el.points[0].y + 0.1);
    }
    ctx.stroke();
  } else if (el.points.length >= 2) {
    const start = el.points[0];
    const end = el.points[el.points.length - 1];

    if (el.tool === 'rect') {
      ctx.beginPath();
      ctx.roundRect(
        Math.min(start.x, end.x),
        Math.min(start.y, end.y),
        Math.abs(end.x - start.x),
        Math.abs(end.y - start.y),
        8
      );
      ctx.stroke();
    } else if (el.tool === 'circle') {
      const rx = Math.abs(end.x - start.x) / 2;
      const ry = Math.abs(end.y - start.y) / 2;
      const cx = (start.x + end.x) / 2;
      const cy = (start.y + end.y) / 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.max(2, rx), Math.max(2, ry), 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (el.tool === 'arrow') {
      const angle = Math.atan2(end.y - start.y, end.x - start.x);
      const headLen = Math.max(10, el.size * 3.5);
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(end.x, end.y);
      ctx.lineTo(
        end.x - headLen * Math.cos(angle - Math.PI / 6),
        end.y - headLen * Math.sin(angle - Math.PI / 6)
      );
      ctx.moveTo(end.x, end.y);
      ctx.lineTo(
        end.x - headLen * Math.cos(angle + Math.PI / 6),
        end.y - headLen * Math.sin(angle + Math.PI / 6)
      );
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function exportBoardPng(canvas: HTMLCanvasElement) {
  const out = document.createElement('canvas');
  out.width = canvas.width;
  out.height = canvas.height;
  const ctx = out.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#f8f9fa';
  ctx.fillRect(0, 0, out.width, out.height);
  // Subtle grid in exported PNG
  const dpr = window.devicePixelRatio || 1;
  const step = 24 * dpr;
  ctx.strokeStyle = 'rgba(0,0,0,0.055)';
  ctx.lineWidth = 1;
  for (let x = 0; x < out.width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, out.height);
    ctx.stroke();
  }
  for (let y = 0; y < out.height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(out.width, y);
    ctx.stroke();
  }
  ctx.drawImage(canvas, 0, 0);
  const a = document.createElement('a');
  a.href = out.toDataURL('image/png');
  a.download = 'system-design-note-board.png';
  a.click();
}
