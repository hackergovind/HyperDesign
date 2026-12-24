import { useState } from 'react';
import type {
  SimRequestProfile,
  SimScenarioId,
  SimulationResult,
} from '../../simulation/engine';
import type { NodeSimConfig } from '../../types';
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
  result: SimulationResult | null;
  onClose: () => void;
  onScenarioChange: (id: SimScenarioId) => void;
  onUsersChange: (users: number) => void;
  onRequestProfileChange: (next: SimRequestProfile) => void;
  onRunTest: (scenarioId?: SimScenarioId, users?: number, profile?: SimRequestProfile) => void;
  onLoadProdTemplate: () => void;
  onSelectNode: (objectId: string) => void;
  onApplyFix: (objectId: string, patch: Partial<NodeSimConfig>) => void;
}

export function SimulationLabDrawer({
  open,
  scenarioId,
  totalUsers,
  requestProfile,
  result,
  onClose,
  onScenarioChange,
  onUsersChange,
  onRequestProfileChange,
  onRunTest,
  onLoadProdTemplate,
  onSelectNode,
  onApplyFix,
}: SimulationLabDrawerProps) {
  const [tab, setTab] = useState<LabTab>('overview');

  if (!open) return null;

  const nodeList = result
    ? Object.values(result.nodeResults).sort((a, b) => b.utilizationPct - a.utilizationPct)
    : [];

  return (
    <section
      data-testid="simulation-lab-drawer"
      className="fixed left-14 right-0 bottom-0 z-30 h-[330px] border-t border-rock-700 bg-rock-925 shadow-[0_-12px_36px_rgba(0,0,0,0.14)] flex flex-col overflow-hidden"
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

      <div className="flex-1 overflow-y-auto p-3.5 bg-rock-900">
        {!result ? (
          <SimulationEmptyState />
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
