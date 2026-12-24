import { TRAFFIC_PATTERNS, type SimulationResult } from '../../simulation/engine';

const CHART_WIDTH = 640;
const CHART_HEIGHT = 62;

export function SimulationTimelineChart({ result }: { result: SimulationResult }) {
  const pts = result.timeline;
  if (!pts || pts.length === 0) return null;

  const maxRps = Math.max(10, ...pts.map((p) => p.rps));
  const maxLat = Math.max(10, ...pts.map((p) => p.latencyMs));
  const stepX = CHART_WIDTH / Math.max(1, pts.length - 1);
  const y = (ratio: number) => (CHART_HEIGHT - 6 - ratio * (CHART_HEIGHT - 14)).toFixed(1);

  const rpsLine = pts
    .map((p, i) => `${(i * stepX).toFixed(1)},${y(p.rps / maxRps)}`)
    .join(' ');
  const rpsArea = `0,${CHART_HEIGHT} ${rpsLine} ${CHART_WIDTH},${CHART_HEIGHT}`;
  const latLine = pts
    .map((p, i) => `${(i * stepX).toFixed(1)},${y(p.latencyMs / maxLat)}`)
    .join(' ');

  const patternLabel = TRAFFIC_PATTERNS.find((p) => p.id === result.requestProfile.pattern)?.label;

  return (
    <div className="rounded-lg border border-rock-750 bg-rock-925 px-3 py-2 flex flex-col gap-1">
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold text-rock-200">
          Request Pattern Curve ({patternLabel}) · Peak {result.peakRps.toLocaleString()} RPS
        </span>
        <div className="flex items-center gap-3 font-mono text-[9.5px]">
          <span className="flex items-center gap-1 text-rock-300">
            <span className="h-2 w-2 rounded-full bg-[#9e6199]" /> RPS Curve
          </span>
          <span className="flex items-center gap-1 text-rock-300">
            <span className="h-2 w-2 rounded-full bg-amber-500" /> p95 Latency
          </span>
        </div>
      </div>
      <svg
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="w-full h-14 overflow-visible"
      >
        <polygon points={rpsArea} fill="rgba(158, 97, 153, 0.16)" />
        <polyline
          points={rpsLine}
          fill="none"
          stroke="#9e6199"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polyline
          points={latLine}
          fill="none"
          stroke="#f59e0b"
          strokeWidth="1.8"
          strokeDasharray="4 3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
