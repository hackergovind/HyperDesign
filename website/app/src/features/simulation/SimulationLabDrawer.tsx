import { useState } from 'react';
import { CheckCircle2, TriangleAlert, Wrench } from 'lucide-react';
import { buildPlainWorkflowReport } from '../../simulation/bots';
import type {
  SimRequestProfile,
  SimScenarioId,
  SimulationResult,
} from '../../simulation/engine';
import type { ModelObject, NodeSimConfig } from '../../types';
import { BottleneckTable } from './BottleneckTable';
import { ScenarioStrip } from './ScenarioStrip';
import { SimulationControlBar } from './SimulationControlBar';
import { SimulationEmptyState } from './SimulationEmptyState';
import { SimulationFindings } from './SimulationFindings';
import { SimulationKpis } from './SimulationKpis';
import { SimulationTabs, type LabTab } from './SimulationTabs';
import { SimulationTimelineChart } from './SimulationTimelineChart';
import { SimulationTrace } from './SimulationTrace';
import { TrafficProfileStrip } from './TrafficProfileStrip';

interface SimulationLabDrawerProps {
  open: boolean;
  scenarioId: SimScenarioId;
  totalUsers: number;
  requestProfile: SimRequestProfile;
  allObjects?: ModelObject[];
  validationErrors?: { id: string; message: string; edgeId?: string; objectId?: string }[];
  result: SimulationResult | null;
  onClose: () => void;
  onScenarioChange: (id: SimScenarioId) => void;
  onUsersChange: (users: number) => void;
  onRequestProfileChange: (next: SimRequestProfile) => void;
  onRunTest: (scenarioId?: SimScenarioId, users?: number, profile?: SimRequestProfile) => void;
  onLoadProdTemplate: () => void;
  onSelectNode: (objectId: string) => void;
  onSelectEdge?: (edgeId: string) => void;
  onApplyFix: (objectId: string, patch: Partial<NodeSimConfig>) => void;
}

export function SimulationLabDrawer({
  open,
  scenarioId,
  totalUsers,
  requestProfile,
  allObjects = [],
  validationErrors = [],
  result,
  onClose,
  onScenarioChange,
  onUsersChange,
  onRequestProfileChange,
  onRunTest,
  onLoadProdTemplate,
  onSelectNode,
  onSelectEdge,
  onApplyFix,
}: SimulationLabDrawerProps) {
  const [tab, setTab] = useState<LabTab>('easy');

  if (!open) return null;

  const nodeList = result
    ? Object.values(result.nodeResults).sort((a, b) => b.utilizationPct - a.utilizationPct)
    : [];
  const plainReport = result ? buildPlainWorkflowReport(result, allObjects, totalUsers) : null;

  return (
    <section
      data-testid="simulation-lab-drawer"
      className="fixed left-12 sm:left-14 right-0 bottom-0 z-30 h-[55svh] sm:h-[330px] border-t border-rock-700 bg-rock-925 shadow-[0_-12px_36px_rgba(0,0,0,0.14)] flex flex-col overflow-hidden"
    >
      <SimulationControlBar
        verdict={result?.verdict}
        onLoadProdTemplate={onLoadProdTemplate}
        onRunTest={() => onRunTest()}
        onClose={onClose}
      />

      <ScenarioStrip
        scenarioId={scenarioId}
        totalUsers={totalUsers}
        onScenarioChange={onScenarioChange}
        onUsersChange={onUsersChange}
        onRunTest={onRunTest}
      />

      <TrafficProfileStrip
        scenarioId={scenarioId}
        totalUsers={totalUsers}
        requestProfile={requestProfile}
        onRequestProfileChange={onRequestProfileChange}
        onRunTest={onRunTest}
      />

      <SimulationTabs
        tab={tab}
        nodeCount={nodeList.length}
        traceCount={result?.trace.length ?? 0}
        auditCount={result?.findings.filter((f) => f.severity !== 'good').length ?? 0}
        ranAt={result?.ranAt}
        onTabChange={setTab}
      />

      <div className="flex-1 overflow-y-auto p-3.5 bg-rock-900 space-y-3">
        {validationErrors.length > 0 && (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 space-y-1.5 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-red-600 dark:text-red-400">
              <TriangleAlert className="w-3.5 h-3.5 shrink-0" />
              <span>{validationErrors.length} Connection / Graph Error(s) Found</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {validationErrors.map((err) => (
                <button
                  key={err.id}
                  type="button"
                  onClick={() => {
                    if (err.edgeId && onSelectEdge) onSelectEdge(err.edgeId);
                    else if (err.objectId) onSelectNode(err.objectId);
                  }}
                  className="px-2 py-1 rounded-md bg-rock-925 hover:bg-red-500/15 border border-red-500/35 text-[11px] text-rock-100 text-left transition"
                  title="Click to jump to this exact error on the canvas"
                >
                  {err.message}
                </button>
              ))}
            </div>
          </div>
        )}

        {!result ? (
          <SimulationEmptyState />
        ) : tab === 'easy' && plainReport ? (
          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-rock-750 bg-rock-925 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`h-11 w-11 rounded-xl flex items-center justify-center text-lg font-extrabold shrink-0 ${
                    plainReport.statusTone === 'good'
                      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40'
                      : plainReport.statusTone === 'warn'
                      ? 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-500/40'
                      : 'bg-red-500/20 text-red-600 dark:text-red-300 border border-red-500/40'
                  }`}
                >
                  {plainReport.grade}
                </div>
                <div>
                  <div className="font-extrabold text-rock-0 text-sm">
                    {plainReport.statusLabel} · {plainReport.score}/100
                  </div>
                  <div className="text-rock-300 mt-0.5">{plainReport.headline}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[10.5px] font-semibold shrink-0">
                <span className="px-2 py-1 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  {plainReport.evaluatedCount} Bots Tested
                </span>
                {plainReport.skippedCount > 0 && (
                  <span className="px-2 py-1 rounded-md bg-rock-800 text-rock-300">
                    {plainReport.skippedCount} Skipped
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-rock-750 bg-rock-925 p-3 space-y-1.5">
                <div className="font-bold text-rock-0">What Happened</div>
                {plainReport.whatHappened.map((line, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-rock-300 text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-n8n-300 mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-rock-750 bg-rock-925 p-3 space-y-1.5">
                <div className="font-bold text-rock-0">Top Bottlenecks &amp; Quick Fixes</div>
                {plainReport.topBottlenecks.length === 0 ? (
                  <div className="text-[11px] text-emerald-600 dark:text-emerald-400">
                    No bottlenecks above 70% load — try higher users or Spike Burst!
                  </div>
                ) : (
                  plainReport.topBottlenecks.map((b) => (
                    <div
                      key={b.objectId}
                      className="flex items-center justify-between gap-2 rounded-lg border border-rock-750 bg-rock-950 px-2.5 py-1.5 text-[11px]"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectNode(b.objectId)}
                        className="text-left min-w-0 hover:underline"
                      >
                        <div className="font-bold text-rock-0 truncate">
                          {b.name} ({b.loadPct}%)
                        </div>
                        <div className="text-[10px] text-rock-400 truncate">{b.botLabel} · {b.reason}</div>
                      </button>
                      {b.fixPatch && (
                        <button
                          type="button"
                          onClick={() => onApplyFix(b.objectId, b.fixPatch!)}
                          className="px-2 py-1 rounded bg-n8n-400 hover:bg-n8n-500 text-neutral-900 font-bold text-[10px] inline-flex items-center gap-1 shrink-0 transition"
                        >
                          <Wrench className="w-3 h-3" />
                          <span>Fix</span>
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : tab === 'overview' ? (
          <div className="space-y-3">
            <SimulationKpis result={result} />
            <SimulationTimelineChart result={result} />
            <BottleneckTable nodes={nodeList} onSelectNode={onSelectNode} />
          </div>
        ) : tab === 'trace' ? (
          <SimulationTrace trace={result.trace} />
        ) : (
          <SimulationFindings findings={result.findings} onApplyFix={onApplyFix} />
        )}
      </div>
    </section>
  );
}
