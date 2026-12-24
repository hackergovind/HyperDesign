import { useEffect, useState } from 'react';
import { loadSvgManifest, type SvgRegistryEntry } from '../../data/svgRegistry';

export function useSvgManifest(open: boolean) {
  const [nodes, setNodes] = useState<SvgRegistryEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || nodes.length > 0) return;
    loadSvgManifest()
      .then((m) => setNodes(m.nodes))
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load registry'));
  }, [open, nodes.length]);

  return { nodes, error };
}
