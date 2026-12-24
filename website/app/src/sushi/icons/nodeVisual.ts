import type { SystemIconKey } from './AnimatedSystemIcons';

export interface NodeVisualMeta {
  slug?: string;
  name: string;
  subtitle?: string;
  category?: string;
  group?: 'system-design' | 'dsa' | 'ai-ml';
  accent?: string;
  mode?: 'executable' | 'design_only';
  inPort?: string;
  outPort?: string;
}

export interface NodeVisualStyle {
  iconKey: SystemIconKey;
  color: string;
  bg: string;
  border: string;
}

const PALETTE = {
  coral: { color: '#7a8a00', bg: '#f7ffbf', border: '#d9ee45' },
  blue: { color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
  indigo: { color: '#4f46e5', bg: '#eef2ff', border: '#c7d2fe' },
  teal: { color: '#0d9488', bg: '#f0fdfa', border: '#99f6e4' },
  emerald: { color: '#059669', bg: '#ecfdf5', border: '#a7f3d0' },
  amber: { color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
  purple: { color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe' },
  rose: { color: '#e11d48', bg: '#fff1f2', border: '#fecdd3' },
  slate: { color: '#1f2937', bg: '#f3f4f6', border: '#d4d4d8' },
};

export function getNodeVisual(meta: NodeVisualMeta): NodeVisualStyle {
  const key = `${meta.slug ?? ''} ${meta.name} ${meta.category ?? ''}`.toLowerCase();
  const cat = (meta.category ?? '').toLowerCase();

  // Specific flagship System Design matches first
  if (/(load.?balanc|lb|reverse.?proxy|ingress)/.test(key)) return { iconKey: 'load-balancer', ...PALETTE.slate };
  if (/(rate.?limit|throttl|quota|token.?bucket|leaky.?bucket)/.test(key)) return { iconKey: 'rate-limiter', ...PALETTE.amber };
  if (/(circuit.?break|retry|failover|bulkhead|dead.?letter|dlq|chaos)/.test(key)) return { iconKey: 'circuit-breaker', ...PALETTE.rose };
  if (/(replica|sync|primary.?secondary|master.?slave)/.test(key)) return { iconKey: 'replication', ...PALETTE.amber };
  if (/(shard|partition|consistent.?hash)/.test(key)) return { iconKey: 'sharding', ...PALETTE.amber };
  if (/(distributed.?lock|mutex|semaphore|consensus|raft|paxos|leader|zk|zookeeper)/.test(key)) return { iconKey: 'distributed-lock', ...PALETTE.indigo };
  if (/(backup|restore|snapshot|recovery|checkpoint)/.test(key)) return { iconKey: 'backup-restore', ...PALETTE.teal };
  if (/(trace|span|jaeger|zipkin|opentelemetry|otel)/.test(key)) return { iconKey: 'trace-span', ...PALETTE.emerald };
  if (/(log|fluent|logstash|elk|loki|audit)/.test(key)) return { iconKey: 'log-aggregator', ...PALETTE.emerald };
  if (/(multi.?region|geo|active.?active|global.?dns|anycast)/.test(key)) return { iconKey: 'multi-region', ...PALETTE.blue };
  if (/(auth|oauth|jwt|oidc|sso|iam|secret|kms|mfa|rbac)/.test(key)) return { iconKey: 'auth-gateway', ...PALETTE.indigo };
  if (/(waf|firewall|ddos|tls|ssl|encrypt|zero.?trust)/.test(key)) return { iconKey: 'waf-firewall', ...PALETTE.rose };
  if (/(discover|registry|consul|etcd|service.?mesh|istio)/.test(key)) return { iconKey: 'service-discovery', ...PALETTE.indigo };
  if (/(gateway|api.?gateway|kong|envoy|endpoint|rest|grpc|graphql|bff)/.test(key)) return { iconKey: 'api-gateway', ...PALETTE.coral };
  if (/(cache|redis|memcache|cdn.?cache|write.?through|write.?back)/.test(key)) return { iconKey: 'cache-redis', ...PALETTE.teal };
  if (/(cdn|edge|cloudflare|fastly|dns)/.test(key)) return { iconKey: 'cdn-edge', ...PALETTE.blue };
  if (/(kafka|rabbit|sqs|queue|broker|stream|cdc)/.test(key)) return { iconKey: 'message-queue', ...PALETTE.coral };
  if (/(pubsub|pub.?sub|sns|event|webhook|socket|ws|notif|email|sms|push)/.test(key)) return { iconKey: 'event-bus', ...PALETTE.coral };
  if (/(vector|qdrant|pinecone|weaviate|milvus|faiss|chroma)/.test(key)) return { iconKey: 'vector-db', ...PALETTE.purple };
  if (/(embed|word2vec|bge|sentence.?trans)/.test(key)) return { iconKey: 'embedding', ...PALETTE.purple };
  if (/(postgres|mysql|mongo|sql|db|database|dynamo|cassandra|spanner|sqlite)/.test(key)) return { iconKey: 'database', ...PALETTE.amber };
  if (/(s3|blob|object.?stor|bucket|hdfs|nfs|file.?stor|storage|lake)/.test(key)) return { iconKey: 'object-storage', ...PALETTE.amber };
  if (/(search|elastic|solr|opensearch|bm25|inverted.?index)/.test(key)) return { iconKey: 'search-engine', ...PALETTE.teal };
  if (/(cron|schedul|timer|delay|batch|airflow)/.test(key)) return { iconKey: 'scheduler', ...PALETTE.slate };
  if (/(metric|monitor|observ|prometh|grafana|apm|alert|health|slo|sli)/.test(key)) return { iconKey: 'monitoring', ...PALETTE.emerald };

  // DSA specific matches
  if (/(binary.?search|two.?pointer|sliding.?window)/.test(key)) return { iconKey: 'binary-search', ...PALETTE.emerald };
  if (/(sort|merge.?sort|quick.?sort|heap.?sort|radix)/.test(key)) return { iconKey: 'sort-bars', ...PALETTE.emerald };
  if (/(hash.?map|hash.?table|bloom|lru|lfu|dictionary)/.test(key)) return { iconKey: 'hash-table', ...PALETTE.teal };
  if (/(stack|deque|priority.?queue|monotonic)/.test(key)) return { iconKey: 'stack-queue', ...PALETTE.emerald };
  if (/(linked.?list|skip.?list|doubly)/.test(key)) return { iconKey: 'linked-list', ...PALETTE.emerald };
  if (/(tree|bst|avl|trie|b.?tree|segment|fenwick|heap)/.test(key)) return { iconKey: 'binary-tree', ...PALETTE.emerald };
  if (/(graph|dijkstra|bfs|dfs|topological|union.?find|bellman|astar)/.test(key)) return { iconKey: 'graph-network', ...PALETTE.indigo };

  // Category-exact mapping for ALL 34 manifest categories (100% coverage!)
  if (cat.includes('agent')) return { iconKey: 'agent-loop', ...PALETTE.purple };
  if (cat.includes('rag')) return { iconKey: 'rag-pipeline', ...PALETTE.purple };
  if (cat.includes('transformer')) return { iconKey: 'transformer', ...PALETTE.purple };
  if (cat.includes('dl layer')) return { iconKey: 'dl-layers', ...PALETTE.indigo };
  if (cat.includes('cv')) return { iconKey: 'cv-vision', ...PALETTE.blue };
  if (cat.includes('nlp') || cat.includes('audio')) return { iconKey: 'nlp-audio', ...PALETTE.teal };
  if (cat.includes('cluster')) return { iconKey: 'clustering', ...PALETTE.purple };
  if (cat.includes('classif')) return { iconKey: 'classification', ...PALETTE.indigo };
  if (cat.includes('regress')) return { iconKey: 'regression', ...PALETTE.blue };
  if (cat.includes('anomal')) return { iconKey: 'anomaly-detect', ...PALETTE.rose };
  if (cat.includes('train')) return { iconKey: 'training-loop', ...PALETTE.emerald };
  if (cat.includes('guardrail')) return { iconKey: 'guardrail', ...PALETTE.rose };
  if (cat.includes('recsys')) return { iconKey: 'recsys', ...PALETTE.coral };
  if (cat.includes('eval') || cat.includes('xai')) return { iconKey: 'eval-xai', ...PALETTE.teal };
  if (cat.includes('feature')) return { iconKey: 'feature-store', ...PALETTE.amber };
  if (cat.includes('ingest')) return { iconKey: 'ingestion', ...PALETTE.blue };
  if (cat.includes('preprocess')) return { iconKey: 'preprocess', ...PALETTE.slate };
  if (cat.includes('dim reduce')) return { iconKey: 'dim-reduce', ...PALETTE.indigo };
  if (cat.includes('ts / rl') || cat.includes('time')) return { iconKey: 'ts-rl', ...PALETTE.coral };
  if (cat.includes('mlops')) return { iconKey: 'dag-workflow', ...PALETTE.blue };
  if (cat.includes('serving')) return { iconKey: 'microservice', ...PALETTE.emerald };
  if (cat.includes('llm')) return { iconKey: 'llm-ai', ...PALETTE.purple };
  if (cat.includes('trees') || cat.includes('graph')) return { iconKey: 'graph-network', ...PALETTE.indigo };
  if (cat.includes('data struct')) return { iconKey: 'hash-table', ...PALETTE.teal };
  if (cat.includes('algorithm')) return { iconKey: 'sort-bars', ...PALETTE.emerald };
  if (cat.includes('caching')) return { iconKey: 'cache-redis', ...PALETTE.teal };
  if (cat.includes('compute')) return { iconKey: 'microservice', ...PALETTE.emerald };
  if (cat.includes('database')) return { iconKey: 'database', ...PALETTE.amber };
  if (cat.includes('messaging')) return { iconKey: 'message-queue', ...PALETTE.coral };
  if (cat.includes('observ')) return { iconKey: 'monitoring', ...PALETTE.emerald };
  if (cat.includes('reliabil')) return { iconKey: 'circuit-breaker', ...PALETTE.rose };
  if (cat.includes('security')) return { iconKey: 'waf-firewall', ...PALETTE.rose };
  if (cat.includes('storage') || cat.includes('cdn')) return { iconKey: 'object-storage', ...PALETTE.amber };
  if (cat.includes('traffic') || cat.includes('api')) return { iconKey: 'api-gateway', ...PALETTE.coral };

  // Final group fallbacks
  if (meta.group === 'ai-ml') return { iconKey: 'llm-ai', ...PALETTE.purple };
  if (meta.group === 'dsa') return { iconKey: 'binary-tree', ...PALETTE.emerald };
  return { iconKey: 'microservice', ...PALETTE.blue };
}
