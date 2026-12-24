import {
  PAYLOAD_SIZES,
  TRAFFIC_PATTERNS,
  type SimRequestProfile,
  type SimScenarioId,
} from '../../simulation/engine';

interface TrafficProfileStripProps {
  scenarioId: SimScenarioId;
  totalUsers: number;
  requestProfile: SimRequestProfile;
  onRequestProfileChange: (next: SimRequestProfile) => void;
  onRunTest: (scenarioId?: SimScenarioId, users?: number, profile?: SimRequestProfile) => void;
}

export function TrafficProfileStrip({
  scenarioId,
  totalUsers,
  requestProfile,
  onRequestProfileChange,
  onRunTest,
}: TrafficProfileStripProps) {
  const applyProfile = (next: SimRequestProfile) => {
    onRequestProfileChange(next);
    onRunTest(scenarioId, totalUsers, next);
  };

  return (
    <div className="px-4 py-1.5 border-b border-rock-750 flex flex-wrap items-center justify-between gap-3 bg-rock-950/60 text-[10.5px]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-rock-400 font-semibold mr-0.5">Pattern:</span>
        {TRAFFIC_PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyProfile({ ...requestProfile, pattern: p.id })}
            className={`px-2 py-0.5 rounded border font-semibold transition ${
              requestProfile.pattern === p.id
                ? 'bg-n8n-400 text-neutral-900 border-n8n-500'
                : 'bg-rock-900 border-rock-750 text-rock-300 hover:bg-rock-800'
            }`}
            title={p.description}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-1.5 text-rock-300">
          <span className="text-rock-400 font-semibold">Read/Write:</span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={requestProfile.readRatio}
            onChange={(e) =>
              applyProfile({ ...requestProfile, readRatio: Number(e.target.value) })
            }
            className="w-20 accent-[#9e6199]"
          />
          <span className="font-mono font-bold text-rock-0 tabular-nums min-w-[60px]">
            {requestProfile.readRatio}%R/{100 - requestProfile.readRatio}%W
          </span>
        </label>

        <div className="flex items-center gap-1">
          <span className="text-rock-400 font-semibold mr-0.5">Payload:</span>
          {PAYLOAD_SIZES.map((ps) => (
            <button
              key={ps.id}
              type="button"
              onClick={() => applyProfile({ ...requestProfile, payloadSize: ps.id })}
              className={`px-1.5 py-0.5 rounded border font-mono text-[10px] transition ${
                requestProfile.payloadSize === ps.id
                  ? 'bg-[#9e6199] text-white border-[#9e6199]'
                  : 'bg-rock-900 border-rock-750 text-rock-300 hover:bg-rock-800'
              }`}
            >
              {ps.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
