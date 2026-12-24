import { ChevronRight } from 'lucide-react';
import type { SvgRegistryEntry } from '../../data/svgRegistry';
import { registryEntryToNodeMeta } from '../../lib/nodeMeta';
import { NodeIcon } from '../../sushi/atoms/NodeIcon';

interface LibraryNodeRowProps {
  node: SvgRegistryEntry;
  onAddNode: (entry: SvgRegistryEntry) => void;
}

export function LibraryNodeRow({ node, onAddNode }: LibraryNodeRowProps) {
  const n = node;
  return (
    <div
      role="button"
      tabIndex={0}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('application/x-sds-svg-node', JSON.stringify(n));
        e.dataTransfer.setData('text/plain', n.slug);
        e.dataTransfer.effectAllowed = 'copy';
      }}
      onClick={() => onAddNode(n)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onAddNode(n);
        }
      }}
      className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left bg-rock-925 hover:bg-rock-950 transition-colors group cursor-grab active:cursor-grabbing select-none"
      style={{ contentVisibility: 'auto', containIntrinsicSize: '340px 58px' }}
      title={`${n.name} (${n.mode}) — drag onto canvas or click to add`}
    >
      <NodeIcon size="sm" meta={registryEntryToNodeMeta(n)} />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="text-[12.5px] font-semibold text-rock-0 truncate group-hover:text-n8n-300 transition-colors">
            {n.name}
          </span>
          <span
            className={`text-[8.5px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
              n.mode === 'executable'
                ? 'bg-emerald-500/15 text-[#15803d] dark:text-[#4ade80]'
                : 'bg-rock-800 text-rock-400'
            }`}
          >
            {n.mode === 'executable' ? 'SIM' : 'SPEC'}
          </span>
        </div>
        <div className="text-[11px] text-rock-400 truncate mt-0.5">
          {n.subtitle || n.categoryLabel}
        </div>
      </div>

      <ChevronRight className="w-4 h-4 text-rock-500 group-hover:text-n8n-400 shrink-0 transition-transform group-hover:translate-x-0.5" />
    </div>
  );
}
