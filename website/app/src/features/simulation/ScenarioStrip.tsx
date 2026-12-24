import { SIM_SCENARIOS, type SimScenarioId } from '../../simulation/engine';

interface ScenarioStripProps {
  scenarioId: SimScenarioId;
  totalUsers: number;
  onScenarioChange: (id: SimScenarioId) => void;
  onUsersChange: (users: number) => void;
  onRunTest: (scenarioId?: SimScenarioId, users?: number) => void;
}

const USER_PRESETS = [100, 1000, 5000, 15000];

export function ScenarioStrip({
  scenarioId,
  totalUsers,
  onScenarioChange,
  onUsersChange,
  onRunTest,
}: ScenarioStripProps) {
  return (
    <div className="px-4 py-2 border-b border-rock-750 flex flex-wrap items-center justify-between gap-3 bg-rock-925">
      <div className="flex flex-wrap items-center gap-1.5">
        {SIM_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              onScenarioChange(sc.id);
              onUsersChange(sc.defaultUsers);
              onRunTest(sc.id, sc.defaultUsers);
            }}
            className={`h-7 px-2.5 rounded-md text-[10.5px] font-semibold border transition ${
              scenarioId === sc.id
                ? 'bg-n8n-400/20 border-n8n-400 text-n8n-300'
                : 'bg-rock-900 border-rock-750 text-rock-300 hover:text-rock-0 hover:bg-rock-800'
            }`}
            title={sc.description}
          >
            {sc.shortLabel}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2.5 text-[11px]">
        <span className="text-rock-400 font-medium whitespace-nowrap">Users / RPS:</span>
        <input
          type="range"
          min={50}
          max={30000}
          step={50}
          value={totalUsers}
          onChange={(e) => {
            const v = Number(e.target.value);
            onUsersChange(v);
            onRunTest(scenarioId, v);
          }}
          className="w-36 accent-[#cce600]"
        />
        <span className="font-mono font-bold text-rock-0 tabular-nums min-w-[68px] text-right">
          {totalUsers.toLocaleString()}
        </span>
        <div className="hidden xl:flex items-center gap-1">
          {USER_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                onUsersChange(preset);
                onRunTest(scenarioId, preset);
              }}
              className="px-1.5 py-0.5 rounded bg-rock-800 hover:bg-rock-700 border border-rock-700 text-[10px] font-mono text-rock-200"
            >
              {preset >= 1000 ? `${preset / 1000}K` : preset}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
