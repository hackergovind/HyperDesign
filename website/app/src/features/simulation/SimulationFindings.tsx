import { AlertTriangle, ShieldAlert, Sparkles, Wrench } from 'lucide-react';
import type { NodeSimConfig } from '../../types';
import { findingCardClass, type Finding } from './simTone';

interface SimulationFindingsProps {
  findings: Finding[];
  onApplyFix: (objectId: string, patch: Partial<NodeSimConfig>) => void;
}

function severityIcon(severity: Finding['severity']) {
  if (severity === 'critical') {
    return <ShieldAlert className="w-4 h-4 text-[#b91c1c] dark:text-[#fca5a5] shrink-0 mt-0.5" />;
  }
  if (severity === 'warning') {
    return <AlertTriangle className="w-4 h-4 text-[#b45309] dark:text-[#fcd34d] shrink-0 mt-0.5" />;
  }
  return <Sparkles className="w-4 h-4 text-[#15803d] dark:text-[#4ade80] shrink-0 mt-0.5" />;
}

export function SimulationFindings({ findings, onApplyFix }: SimulationFindingsProps) {
  return (
    <div className="space-y-2">
      {findings.map((f) => (
        <div
          key={f.id}
          className={`rounded-lg border p-3 flex items-start justify-between gap-3 ${findingCardClass(
            f.severity
          )}`}
        >
          <div className="flex items-start gap-2.5 min-w-0">
            {severityIcon(f.severity)}
            <div>
              <div className="text-xs font-bold text-rock-0">{f.title}</div>
              <div className="text-[11px] text-rock-300 mt-0.5">{f.detail}</div>
            </div>
          </div>
          {f.fixAction && (
            <button
              type="button"
              onClick={() => onApplyFix(f.fixAction!.objectId, f.fixAction!.patch)}
              className="shrink-0 h-7 px-2.5 rounded-md bg-n8n-400 hover:bg-n8n-500 text-neutral-900 text-[10.5px] font-bold flex items-center gap-1 transition"
            >
              <Wrench className="w-3 h-3" />
              <span>{f.fixAction.label}</span>
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
