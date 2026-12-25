import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ExternalLink, Layers, Play, X } from 'lucide-react';
import { DEMO_WORKFLOWS, type DemoWorkflow } from '../data/demoWorkflows';
import { AnimatedSystemIcon } from '../sushi/icons/AnimatedSystemIcons';

interface DemoWorkflowsModalProps {
  open: boolean;
  onClose: () => void;
  onOpenDemo: (workflow: DemoWorkflow) => void;
}

export const DemoWorkflowsModal: React.FC<DemoWorkflowsModalProps> = ({
  open,
  onClose,
  onOpenDemo,
}) => {
  const [selectedId, setSelectedId] = useState<string>(DEMO_WORKFLOWS[0].id);

  if (!open) return null;

  const selected = DEMO_WORKFLOWS.find((w) => w.id === selectedId) ?? DEMO_WORKFLOWS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        data-testid="demo-workflows-modal"
        className="w-full max-w-5xl max-h-[88vh] flex flex-col rounded-2xl border border-rock-750 bg-rock-925 shadow-2xl overflow-hidden text-rock-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-rock-750 bg-rock-900/60 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-n8n-400 text-neutral-900 flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-rock-0">
                Production Demo Blueprints ({DEMO_WORKFLOWS.length})
              </h2>
              <p className="text-[11px] text-rock-400">
                Open any blueprint on canvas to inspect flows, docs &amp; evaluate manually (Ctrl+Z returns to your previous diagram).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-lg hover:bg-rock-800 text-rock-400 hover:text-rock-0 flex items-center justify-center transition"
            aria-label="Close demo blueprints"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
          {/* Left selector list */}
          <div className="md:w-[300px] shrink-0 border-b md:border-b-0 md:border-r border-rock-750 overflow-y-auto p-3 space-y-2 bg-rock-950/50">
            {DEMO_WORKFLOWS.map((wf) => {
              const active = wf.id === selected.id;
              return (
                <button
                  key={wf.id}
                  type="button"
                  onClick={() => setSelectedId(wf.id)}
                  className={`w-full text-left rounded-xl border p-3 transition flex items-start gap-2.5 ${
                    active
                      ? 'bg-n8n-400/15 border-n8n-600/45 dark:border-n8n-400/45'
                      : 'bg-rock-925 border-rock-750 hover:bg-rock-800/70'
                  }`}
                >
                  <div
                    className="h-9 w-9 rounded-lg border flex items-center justify-center shrink-0"
                    style={{ backgroundColor: wf.accentBg, borderColor: wf.accentBorder }}
                  >
                    <AnimatedSystemIcon
                      iconKey={wf.iconKey}
                      color={wf.accentColor}
                      state="active"
                      className="w-5 h-5"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-rock-0 truncate">{wf.title}</div>
                    <div className="text-[10.5px] text-n8n-300 font-semibold mt-0.5">
                      {wf.highlight}
                    </div>
                    <div className="text-[10px] text-rock-400 mt-0.5">
                      {wf.objects.length} nodes · {wf.connections.length} links
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right detail + docs */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-rock-750">
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-n8n-300">
                  {selected.highlight}
                </div>
                <h3 className="text-xl font-extrabold text-rock-0 mt-0.5">{selected.title}</h3>
                <p className="text-xs text-rock-300 mt-1 leading-relaxed">{selected.doc.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenDemo(selected)}
                className="h-10 px-5 rounded-xl bg-n8n-400 hover:bg-n8n-500 text-neutral-900 font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-sm shrink-0 transition"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Open on Canvas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-rock-750 bg-rock-950/60 p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-rock-0">
                  <BookOpen className="w-3.5 h-3.5 text-n8n-300" />
                  <span>Workflow Steps</span>
                </div>
                <ol className="space-y-1.5 text-rock-300">
                  {selected.doc.workflowSteps.map((s, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-bold text-n8n-300 tabular-nums shrink-0">{i + 1}.</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-rock-750 bg-rock-950/60 p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-rock-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Reliability &amp; Evaluation</span>
                </div>
                <ul className="space-y-1.5 text-rock-300">
                  {selected.doc.reliability.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-rock-750 bg-rock-950/60 p-3.5 space-y-2">
              <div className="font-bold text-rock-0">Key Components</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selected.doc.responsibilities.map((item) => (
                  <div key={item.component} className="rounded-lg border border-rock-750 bg-rock-925 p-2.5">
                    <div className="font-bold text-rock-0">{item.component}</div>
                    <div className="text-[11px] text-rock-400 mt-0.5">{item.responsibility}</div>
                  </div>
                ))}
              </div>
            </div>

            {selected.doc.sources.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] font-semibold text-rock-400">Sources:</span>
                {selected.doc.sources.map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-rock-750 bg-rock-950 hover:bg-rock-800 text-[11px] text-n8n-300 font-medium transition"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
