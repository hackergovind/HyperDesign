import type { ObjectKind } from '../../types';
import { AnimatedSystemIcon, type SystemIconKey } from '../../sushi/icons/AnimatedSystemIcons';

const KIND_ICON_MAP: Record<ObjectKind, SystemIconKey> = {
  person: 'person',
  bot: 'llm-ai',
  system: 'microservice',
  group: 'dag-workflow',
  webapp: 'cdn-edge',
  uiview: 'cdn-edge',
  api: 'api-gateway',
  controller: 'api-gateway',
  database: 'database',
  bucket: 'object-storage',
  app: 'microservice',
  library: 'feature-store',
  event: 'event-bus',
  client: 'person',
};

export function KindIcon({ kind, color }: { kind: ObjectKind; color: string }) {
  return (
    <AnimatedSystemIcon
      iconKey={KIND_ICON_MAP[kind] ?? 'microservice'}
      color={color}
      className="w-4 h-4 shrink-0"
    />
  );
}
