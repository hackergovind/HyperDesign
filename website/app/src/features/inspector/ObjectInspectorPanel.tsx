import { ArrowUpRight, BookOpen, Bot, CheckCircle2, Play, Trash2, TriangleAlert, Wrench, X } from 'lucide-react';
import { useState } from 'react';
import { KIND_MAP } from '../../data/catalog';
import { runMicroSim, type DeterministicSimOutput } from '../../data/svgRegistry';
import { getToolDocBySlug } from '../../data/toolDocs';
import { evaluateSingleNodeBot, resolveNodeBot, type SingleBotReport } from '../../simulation/bots';
import type { ModelObject, TeamRecord } from '../../types';
import { ObjectFields } from './ObjectFields';
import { ObjectSimPanel } from './ObjectSimPanel';
import { ProductionSpecsPanel } from './ProductionSpecsPanel';

interface ObjectInspectorPanelProps {
  obj: ModelObject;
  teams: TeamRecord[];
  onClose: () => void;
  onUpdateObject: (id: string, patch: Partial<ModelObject>) => void;
  onDeleteObject: (id: string) => void;
  onZoomIntoObject: (objectId: string) => void;
  onOpenDocs?: (slug: string) => void;
}

function InspectorHeader({ obj, onClose }: { obj: ModelObject; onClose: () => void }) {
  const meta = KIND_MAP[obj.kind];
  return (
    <div className="px-4 pt-3.5 pb-2.5 border-b border-rock-800 flex items-start justify-between gap-2">
      <div className="min-w-0">
        <span
          className="inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
          style={{ backgroundColor: meta.badgeBg, color: meta.accent }}
        >
          {meta.label} · L{obj.level}
        </span>
        <h3 className="mt-1 text-sm font-semibold text-rock-0 truncate">{obj.name}</h3>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="h-7 w-7 rounded-md hover:bg-rock-800 flex items-center justify-center text-rock-400 hover:text-rock-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export function ObjectInspectorPanel({
  obj,
  teams,
  onClose,
  onUpdateObject,
  onDeleteObject,
  onZoomIntoObject,
  onOpenDocs,
}: ObjectInspectorPanelProps) {
  const [simResult, setSimResult] = useState<DeterministicSimOutput | null>(null);
  const [botUsers, setBotUsers] = useState<number>(1000);
  const [botReport, setBotReport] = useState<{ objectId: string; data: SingleBotReport } | null>(null);
  const toolDoc = getToolDocBySlug(obj.svgSlug);
  const botMeta = resolveNodeBot(obj);
  const activeBotReport = botReport?.objectId === obj.id ? botReport.data : null;
  const canDrill = obj.level < 3 && obj.kind !== 'person' && obj.kind !== 'bot';

  const handleRunMicroSim = () => {
    const res = runMicroSim(obj);
    setSimResult(res);
    onUpdateObject(obj.id, { runtimeState: res.suggestedState });
  };

  const handleRunBotCheck = (users = botUsers) => {
    const rep = evaluateSingleNodeBot(obj, users);
    setBotReport({ objectId: obj.id, data: rep });
    if (rep.bot.tier === 'evaluable') {
      onUpdateObject(obj.id, { runtimeState: rep.suggestedState });
    }
  };

  return (
    <aside className="fixed right-0 top-14 bottom-0 z-30 w-[calc(100vw-48px)] sm:w-[360px] sm:max-w-[calc(100vw-56px)] border-l border-rock-750 bg-rock-925 shadow-2xl overflow-hidden flex flex-col">
      <InspectorHeader obj={obj} onClose={onClose} />

      {obj.svgSlug && (
        <ObjectSimPanel
          obj={obj}
          simResult={simResult}
          onUpdateObject={onUpdateObject}
          onRunMicroSim={handleRunMicroSim}
        />
      )}

      <div className="p-4 overflow-y-auto space-y-3 text-xs">
        {toolDoc && onOpenDocs && (
          <button
            type="button"
            onClick={() => onOpenDocs(toolDoc.slug)}
            className="w-full py-2 rounded-lg bg-rock-900 hover:bg-rock-800 border border-rock-700 text-rock-0 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition"
          >
            <BookOpen className="w-3.5 h-3.5 text-n8n-300" />
            <span>Open Tool Documentation</span>
          </button>
        )}

        <ObjectFields obj={obj} teams={teams} onUpdateObject={onUpdateObject} />

        <ProductionSpecsPanel obj={obj} onUpdateObject={onUpdateObject} />

        {/* Deterministic Single-Node Bot Check (incl. RAG & Agentic AI bots) */}
        <div className="rounded-xl border border-rock-750 bg-rock-900/70 p-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <Bot className="w-3.5 h-3.5 text-n8n-300 shrink-0" />
              <span className="font-bold text-rock-0 truncate">{botMeta.label}</span>
            </div>
            <span
              className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold uppercase shrink-0 ${
                botMeta.tier === 'evaluable'
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'bg-rock-800 text-rock-400'
              }`}
            >
              {botMeta.tier}
            </span>
          </div>
          <p className="text-[10.5px] text-rock-400 leading-snug">{botMeta.roleNote}</p>

          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min={10}
              max={500000}
              value={botUsers}
              onChange={(e) => setBotUsers(Math.max(10, Number(e.target.value) || 1000))}
              className="w-24 rounded-md bg-rock-950 border border-rock-700 px-2 py-1 text-[11px] text-rock-0 tabular-nums focus:outline-none focus:border-n8n-400"
              aria-label="Concurrent users for bot check"
            />
            <span className="text-[10.5px] text-rock-400">users</span>
            <button
              type="button"
              data-testid="inspector-run-bot-check"
              onClick={() => handleRunBotCheck()}
              className="ml-auto px-2.5 py-1 rounded-md bg-n8n-400 hover:bg-n8n-500 text-neutral-900 font-bold text-[11px] inline-flex items-center gap-1 transition"
            >
              <Play className="w-3 h-3" />
              <span>Run Bot Check</span>
            </button>
          </div>

          {activeBotReport && (
            <div className="rounded-lg border border-rock-750 bg-rock-950 p-2.5 space-y-2 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-rock-0 capitalize">{activeBotReport.status}</span>
                {activeBotReport.bot.tier === 'evaluable' && (
                  <span className="font-mono text-[10px] text-rock-300">
                    {activeBotReport.utilizationPct}% · {activeBotReport.estLatencyMs}ms
                  </span>
                )}
              </div>
              <p className="text-rock-300 leading-snug">{activeBotReport.plainSummary}</p>
              <div className="space-y-1">
                {activeBotReport.checks.map((ck, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-[10.5px]">
                    {ck.status === 'pass' ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                    ) : (
                      <TriangleAlert
                        className={`w-3 h-3 mt-0.5 shrink-0 ${
                          ck.status === 'fail' ? 'text-red-500' : 'text-amber-500'
                        }`}
                      />
                    )}
                    <span className="text-rock-300">
                      <strong className="text-rock-100">{ck.label}:</strong> {ck.detail}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-[10.5px] text-n8n-300 pt-1 border-t border-rock-800">
                {activeBotReport.recommendation}
              </div>
              {activeBotReport.suggestedPatch && (
                <button
                  type="button"
                  onClick={() => {
                    onUpdateObject(obj.id, {
                      simConfig: {
                        ...(obj.simConfig ?? {
                          capacityRps: 900,
                          replicas: 1,
                          baseLatencyMs: 16,
                        }),
                        ...activeBotReport.suggestedPatch,
                      },
                    });
                    handleRunBotCheck();
                  }}
                  className="w-full py-1.5 rounded-md bg-n8n-400/20 hover:bg-n8n-400/30 border border-n8n-600/45 text-n8n-300 font-bold text-[10.5px] inline-flex items-center justify-center gap-1 transition"
                >
                  <Wrench className="w-3 h-3" />
                  <span>Apply Suggested Fix &amp; Re-Check</span>
                </button>
              )}
            </div>
          )}
        </div>

        {canDrill && (
          <button
            type="button"
            onClick={() => onZoomIntoObject(obj.id)}
            className="w-full rounded-md bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 py-1.5 text-cyan-300 font-medium flex items-center justify-center gap-1.5 transition"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Zoom into L{obj.level + 1} diagram</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onDeleteObject(obj.id)}
          className="w-full rounded-md bg-red-500/10 hover:bg-red-500/20 border border-red-500/35 py-1.5 text-[#b91c1c] dark:text-[#fca5a5] font-medium flex items-center justify-center gap-1.5 transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete model object</span>
        </button>
      </div>
    </aside>
  );
}
