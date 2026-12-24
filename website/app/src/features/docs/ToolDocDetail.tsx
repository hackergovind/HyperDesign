import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import type { ToolDoc } from '../../data/toolDocs';
import { docToNodeMeta } from '../../lib/nodeMeta';
import { NodeIcon } from '../../sushi/atoms/NodeIcon';

function DocHeaderBlock({ doc }: { doc: ToolDoc }) {
  return (
    <div className="flex items-center gap-4">
      <div className="p-2 rounded-2xl bg-rock-950 border border-rock-750 shadow-sm shrink-0">
        <NodeIcon meta={docToNodeMeta(doc)} size="lg" state="active" />
      </div>
      <div className="min-w-0">
        <h2 className="text-xl font-bold text-rock-0 leading-tight">{doc.name}</h2>
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="px-2 py-0.5 rounded-md bg-rock-850 border border-rock-750 text-rock-200 font-semibold">
            {doc.categoryLabel}
          </span>
          <span
            className={`px-2 py-0.5 rounded-md font-bold ${
              doc.mode === 'executable'
                ? 'bg-emerald-500/15 text-emerald-500'
                : 'bg-rock-800 text-rock-400'
            }`}
          >
            {doc.mode === 'executable' ? 'Executable (SIM)' : 'Design Only'}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-rock-900 border border-rock-750 font-mono text-rock-300">
            {doc.inputPort} → {doc.outputPort}
          </span>
        </div>
      </div>
    </div>
  );
}

function DocSectionHeading({ children }: { children: string }) {
  return (
    <h3 className="text-[11px] font-bold uppercase tracking-wider text-rock-400">{children}</h3>
  );
}

function DocCodeExample({ doc }: { doc: ToolDoc }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [doc.slug]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(doc.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <DocSectionHeading>Example Code</DocSectionHeading>
        <button
          type="button"
          onClick={handleCopy}
          className="text-[11px] font-medium text-rock-300 hover:text-rock-0 flex items-center gap-1 px-2 py-1 rounded hover:bg-rock-800 transition"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="rounded-xl bg-[#0f172a] border border-rock-750 p-4 text-xs font-mono text-[#e2e8f0] overflow-x-auto leading-relaxed">
        <code>{doc.code}</code>
      </pre>
    </div>
  );
}

export function ToolDocDetail({ doc }: { doc: ToolDoc }) {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="space-y-5">
        <DocHeaderBlock doc={doc} />

        <div className="space-y-1.5">
          <DocSectionHeading>Overview</DocSectionHeading>
          <p className="text-sm text-rock-100 leading-relaxed">{doc.theory}</p>
        </div>

        <div className="space-y-2">
          <DocSectionHeading>Real-World Uses</DocSectionHeading>
          <ul className="space-y-1.5 text-sm text-rock-200">
            {doc.realWorld.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-n8n-400 shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <DocCodeExample doc={doc} />

        <div className="pt-2 border-t border-rock-800 flex items-center justify-between gap-3 flex-wrap">
          <div className="text-xs text-rock-400">Learn more from the official documentation:</div>
          <a
            href={doc.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-n8n-400 hover:bg-n8n-500 text-neutral-900 text-xs font-bold transition shadow-sm"
          >
            <span>{doc.officialLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
