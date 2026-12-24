import type { ToolDoc } from '../../data/toolDocs';
import { docToNodeMeta } from '../../lib/nodeMeta';
import { NodeIcon } from '../../sushi/atoms/NodeIcon';

interface ToolDocCardProps {
  doc: ToolDoc;
  onSelect: () => void;
}

export function ToolDocCard({ doc, onSelect }: ToolDocCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      style={{ contentVisibility: 'auto', containIntrinsicSize: '260px 64px' }}
      className="p-2.5 rounded-xl border border-rock-750 bg-rock-900 hover:border-n8n-400/60 hover:bg-rock-850 text-left flex items-center gap-3 transition"
    >
      <NodeIcon meta={docToNodeMeta(doc)} size="sm" state="active" />
      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold text-rock-0 truncate">{doc.name}</div>
        <div className="mt-0.5 text-[10px] text-rock-400 truncate">{doc.categoryLabel}</div>
      </div>
    </button>
  );
}
