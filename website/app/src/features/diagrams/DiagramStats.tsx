import { MessageSquare } from 'lucide-react';
import { StatTile } from '../../sushi/molecules/StatTile';

interface DiagramStatsProps {
  nodeCount: number;
  connectionCount: number;
  flowCount: number;
  openComments: number;
}

export function DiagramStats({ nodeCount, connectionCount, flowCount, openComments }: DiagramStatsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
      <StatTile label="Nodes">{nodeCount}</StatTile>
      <StatTile label="Connections">{connectionCount}</StatTile>
      <StatTile label="Flows">{flowCount}</StatTile>
      <StatTile label="Comments">
        <MessageSquare className="w-3.5 h-3.5 text-rock-400" />
        {openComments}
      </StatTile>
    </div>
  );
}
