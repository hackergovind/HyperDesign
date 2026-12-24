import { traceLevelClass, type TraceLine } from './simTone';

export function SimulationTrace({ trace }: { trace: TraceLine[] }) {
  return (
    <div className="rounded-lg border border-rock-750 bg-rock-925 p-3 font-mono text-[11px] space-y-1.5">
      {trace.map((line) => (
        <div key={line.step} className="flex items-start gap-2.5">
          <span className="text-rock-500 w-5 text-right shrink-0">#{line.step}</span>
          <span className={traceLevelClass(line.level)}>{line.message}</span>
        </div>
      ))}
    </div>
  );
}
