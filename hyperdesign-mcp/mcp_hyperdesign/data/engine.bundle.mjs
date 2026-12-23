// assets-src/vendor/data/catalog.ts
var OBJECT_KINDS = [
  // Level 1
  { kind: "person", label: "Person", level: 1, accent: "#38bdf8", border: "#0284c7", badgeBg: "rgba(56,189,248,0.14)", defaultWidth: 204, defaultHeight: 114 },
  { kind: "bot", label: "Bot", level: 1, accent: "#a78bfa", border: "#7c3aed", badgeBg: "rgba(167,139,250,0.14)", defaultWidth: 204, defaultHeight: 114 },
  { kind: "system", label: "System", level: 1, accent: "#73e5f6", border: "#27cde9", badgeBg: "rgba(115,229,246,0.12)", defaultWidth: 228, defaultHeight: 124 },
  { kind: "group", label: "Group", level: 1, accent: "#adb3b3", border: "#595f61", badgeBg: "rgba(173,179,179,0.08)", defaultWidth: 460, defaultHeight: 300 },
  // Level 2
  { kind: "webapp", label: "Web App", level: 2, accent: "#60a5fa", border: "#2563eb", badgeBg: "rgba(96,165,250,0.14)", defaultWidth: 216, defaultHeight: 118 },
  { kind: "api", label: "API", level: 2, accent: "#34d399", border: "#059669", badgeBg: "rgba(52,211,153,0.14)", defaultWidth: 216, defaultHeight: 118 },
  { kind: "database", label: "Database", level: 2, accent: "#fbbf24", border: "#d97706", badgeBg: "rgba(251,191,36,0.14)", defaultWidth: 208, defaultHeight: 118 },
  { kind: "bucket", label: "Bucket", level: 2, accent: "#fb923c", border: "#ea580c", badgeBg: "rgba(251,146,60,0.14)", defaultWidth: 208, defaultHeight: 118 },
  { kind: "app", label: "App", level: 2, accent: "#818cf8", border: "#4f46e5", badgeBg: "rgba(129,140,248,0.14)", defaultWidth: 216, defaultHeight: 118 },
  // Level 3
  { kind: "controller", label: "Controller", level: 3, accent: "#2dd4bf", border: "#0d9488", badgeBg: "rgba(45,212,191,0.14)", defaultWidth: 202, defaultHeight: 108 },
  { kind: "library", label: "Library", level: 3, accent: "#f472b6", border: "#db2777", badgeBg: "rgba(244,114,182,0.14)", defaultWidth: 202, defaultHeight: 108 },
  { kind: "event", label: "Event", level: 3, accent: "#facc15", border: "#ca8a04", badgeBg: "rgba(250,204,21,0.14)", defaultWidth: 202, defaultHeight: 108 },
  { kind: "uiview", label: "UI View", level: 3, accent: "#38bdf8", border: "#0284c7", badgeBg: "rgba(56,189,248,0.14)", defaultWidth: 202, defaultHeight: 108 },
  { kind: "client", label: "Client", level: 3, accent: "#c084fc", border: "#9333ea", badgeBg: "rgba(192,132,252,0.14)", defaultWidth: 202, defaultHeight: 108 }
];
var KIND_MAP = OBJECT_KINDS.reduce(
  (acc, item) => {
    acc[item.kind] = item;
    return acc;
  },
  {}
);
var INITIAL_LANDSCAPE = {
  name: "Blogwoman",
  version: "latest",
  objects: [],
  connections: [],
  diagrams: [
    {
      id: "diag-context-1",
      name: "Context Diagram",
      level: 1,
      domain: "Default domain",
      description: "",
      lastEdited: "18th Dec 2026",
      pinned: true,
      placements: [],
      comments: [],
      flows: []
    }
  ],
  drafts: [],
  adrs: [],
  teams: [
    {
      id: "team-platform",
      name: "Platform Core",
      color: "#27cde9",
      members: ["Kecome"],
      description: "Owns core publishing APIs, caching, and infrastructure."
    },
    {
      id: "team-editorial",
      name: "Editorial",
      color: "#00d492",
      members: ["Kecome"],
      description: "Owns authoring tools and publishing workflows."
    }
  ],
  history: [
    {
      id: "hist-1",
      actor: "Kecome",
      action: "created diagram",
      target: "Context Diagram",
      timestamp: "18th Dec 2026, 22:30"
    }
  ],
  activeDraftId: null
};
var SAMPLE_LANDSCAPE_PATCH = {
  teams: [
    {
      id: "team-platform",
      name: "Platform Core",
      color: "#27cde9",
      members: ["Kecome", "Asha R."],
      description: "Owns core publishing APIs, caching, and database reliability."
    },
    {
      id: "team-editorial",
      name: "Editorial",
      color: "#00d492",
      members: ["Kecome", "Maya S."],
      description: "Owns CMS studio, review workflows, and SEO."
    },
    {
      id: "team-growth",
      name: "Growth",
      color: "#a78bfa",
      members: ["Dev K."],
      description: "Owns newsletters, analytics, and reader retention."
    }
  ],
  objects: [
    {
      id: "obj-reader",
      name: "Blog Reader",
      kind: "person",
      level: 1,
      description: "Reads articles, leaves comments, and subscribes to weekly digests.",
      status: "live",
      tags: ["External"],
      technology: ["Web Browser"],
      teamId: "team-growth",
      links: [],
      updatedAt: "18th Dec 2026"
    },
    {
      id: "obj-author",
      name: "Editorial Author",
      kind: "person",
      level: 1,
      description: "Drafts, schedules, and publishes editorial stories.",
      status: "live",
      tags: ["Internal"],
      technology: ["Admin Studio"],
      teamId: "team-editorial",
      links: [],
      updatedAt: "18th Dec 2026"
    },
    {
      id: "obj-blogwoman",
      name: "Blogwoman Platform",
      kind: "system",
      level: 1,
      description: "Core publishing platform delivering articles, media, and subscriptions.",
      status: "live",
      tags: ["Core", "C4-L1"],
      technology: ["Next.js", "Node.js", "PostgreSQL"],
      teamId: "team-platform",
      links: [{ label: "Production App", url: "https://blogwoman.example.com" }],
      updatedAt: "18th Dec 2026"
    },
    {
      id: "obj-cdn",
      name: "Cloudflare CDN & WAF",
      kind: "system",
      level: 1,
      description: "Edge caching, DDoS protection, and Turnstile bot mitigation.",
      status: "live",
      tags: ["Infrastructure", "External"],
      technology: ["Cloudflare"],
      teamId: "team-platform",
      links: [],
      updatedAt: "18th Dec 2026"
    },
    {
      id: "obj-mail",
      name: "Newsletter Service",
      kind: "system",
      level: 1,
      description: "Dispatches transactional emails and weekly digest campaigns.",
      status: "live",
      tags: ["External", "Messaging"],
      technology: ["Resend", "SMTP"],
      teamId: "team-growth",
      links: [],
      updatedAt: "18th Dec 2026"
    },
    // Level 2 inside Blogwoman Platform
    {
      id: "obj-web",
      name: "Next.js Web App",
      kind: "webapp",
      level: 2,
      parentObjectId: "obj-blogwoman",
      description: "SSR public blog frontend and SEO sitemap generator.",
      status: "live",
      tags: ["Frontend"],
      technology: ["Next.js", "React", "Tailwind"],
      teamId: "team-platform",
      links: [],
      updatedAt: "18th Dec 2026"
    },
    {
      id: "obj-api",
      name: "Content API",
      kind: "api",
      level: 2,
      parentObjectId: "obj-blogwoman",
      description: "REST/GraphQL service managing posts, authors, and subscriptions.",
      status: "live",
      tags: ["Backend"],
      technology: ["Node.js", "Fastify"],
      teamId: "team-platform",
      links: [],
      updatedAt: "18th Dec 2026"
    },
    {
      id: "obj-db",
      name: "Primary Database",
      kind: "database",
      level: 2,
      parentObjectId: "obj-blogwoman",
      description: "Stores articles, users, comments, and newsletter subscribers.",
      status: "live",
      tags: ["Storage"],
      technology: ["PostgreSQL"],
      teamId: "team-platform",
      links: [],
      updatedAt: "18th Dec 2026"
    },
    {
      id: "obj-bucket",
      name: "Media Bucket",
      kind: "bucket",
      level: 2,
      parentObjectId: "obj-blogwoman",
      description: "Stores cover images, videos, and editorial uploads.",
      status: "future",
      tags: ["Storage"],
      technology: ["Cloudflare R2"],
      teamId: "team-editorial",
      links: [],
      updatedAt: "18th Dec 2026"
    }
  ],
  connections: [
    {
      id: "conn-1",
      sourceId: "obj-reader",
      targetId: "obj-blogwoman",
      label: "Reads stories & subscribes",
      description: "HTTPS requests for articles and RSS/newsletter signup.",
      technology: ["HTTPS", "REST"],
      direction: "one-way",
      status: "live",
      tags: ["Public"]
    },
    {
      id: "conn-2",
      sourceId: "obj-author",
      targetId: "obj-blogwoman",
      label: "Publishes drafts & media",
      description: "Authenticated editorial publishing workflow.",
      technology: ["HTTPS", "GraphQL"],
      direction: "one-way",
      status: "live",
      tags: ["Auth"]
    },
    {
      id: "conn-3",
      sourceId: "obj-blogwoman",
      targetId: "obj-cdn",
      label: "Serves cached assets",
      description: "Static images and edge-cached HTML.",
      technology: ["CDN"],
      direction: "two-way",
      status: "live",
      tags: ["Edge"]
    },
    {
      id: "conn-4",
      sourceId: "obj-blogwoman",
      targetId: "obj-mail",
      label: "Dispatches digest emails",
      description: "Async webhook on new post publish.",
      technology: ["JSON/HTTPS"],
      direction: "one-way",
      status: "live",
      tags: ["Async"]
    },
    // L2 connections
    {
      id: "conn-l2-1",
      sourceId: "obj-web",
      targetId: "obj-api",
      label: "Fetches posts",
      description: "Server-side fetch for published posts.",
      technology: ["REST"],
      direction: "one-way",
      status: "live",
      tags: ["Internal"]
    },
    {
      id: "conn-l2-2",
      sourceId: "obj-api",
      targetId: "obj-db",
      label: "Reads/writes records",
      description: "Pooled SQL queries via Prisma.",
      technology: ["TCP", "SQL"],
      direction: "two-way",
      status: "live",
      tags: ["Internal"]
    },
    {
      id: "conn-l2-3",
      sourceId: "obj-api",
      targetId: "obj-bucket",
      label: "Stores cover images",
      description: "Presigned S3-compatible uploads.",
      technology: ["S3 API"],
      direction: "one-way",
      status: "future",
      tags: ["Media"]
    }
  ],
  diagrams: [
    {
      id: "diag-context-1",
      name: "Context Diagram",
      level: 1,
      domain: "Default domain",
      description: "High-level system context for the Blogwoman publishing platform.",
      lastEdited: "18th Dec 2026",
      pinned: true,
      placements: [
        { objectId: "obj-reader", x: 140, y: 210, width: 210, height: 118 },
        { objectId: "obj-author", x: 140, y: 400, width: 210, height: 118 },
        { objectId: "obj-blogwoman", x: 500, y: 290, width: 248, height: 136 },
        { objectId: "obj-cdn", x: 890, y: 200, width: 224, height: 122 },
        { objectId: "obj-mail", x: 890, y: 400, width: 224, height: 122 }
      ],
      comments: [
        {
          id: "cmt-1",
          x: 625,
          y: 260,
          author: "Kecome",
          text: "Double-check whether Turnstile validation should be shown on the Reader -> CDN edge.",
          createdAt: "18th Dec 2026",
          resolved: false,
          replies: [
            {
              id: "rep-1",
              author: "Asha R.",
              text: "Agreed\u2014let us capture that in the L2 App diagram too.",
              createdAt: "Just now"
            }
          ]
        }
      ],
      flows: [
        {
          id: "flow-publish",
          name: "Publish & Notify Readers",
          description: "End-to-end flow when an author publishes a new article.",
          steps: [
            { id: "step-1", connectionId: "conn-2", description: "Author publishes article", order: 1 },
            { id: "step-2", connectionId: "conn-3", description: "Warm edge cache on CDN", order: 2 },
            { id: "step-3", connectionId: "conn-4", description: "Trigger subscriber digest", order: 3 }
          ]
        }
      ]
    },
    {
      id: "diag-app-blogwoman",
      name: "Blogwoman Platform \u2014 Apps",
      level: 2,
      domain: "Default domain",
      parentObjectId: "obj-blogwoman",
      description: "Container/App breakdown inside Blogwoman Platform.",
      lastEdited: "18th Dec 2026",
      pinned: false,
      placements: [
        { objectId: "obj-web", x: 160, y: 250, width: 220, height: 120 },
        { objectId: "obj-api", x: 490, y: 250, width: 220, height: 120 },
        { objectId: "obj-db", x: 820, y: 170, width: 215, height: 118 },
        { objectId: "obj-bucket", x: 820, y: 340, width: 215, height: 118 }
      ],
      comments: [],
      flows: [
        {
          id: "flow-read",
          name: "Article Read Path",
          description: "Reader fetches a published article via SSR.",
          steps: [
            { id: "fs-1", connectionId: "conn-l2-1", description: "Web App requests article JSON", order: 1 },
            { id: "fs-2", connectionId: "conn-l2-2", description: "API queries PostgreSQL", order: 2 }
          ]
        }
      ]
    }
  ],
  drafts: [
    {
      id: "draft-1",
      name: "Move media storage to R2",
      status: "open",
      author: "Kecome",
      createdAt: "18th Dec 2026",
      description: "Proposes adding Cloudflare R2 bucket and presigned upload API."
    }
  ],
  adrs: [
    {
      id: "adr-1",
      title: "ADR-001: Use Cloudflare CDN & WAF in front of Next.js",
      status: "accepted",
      context: "Editorial spikes cause high origin CPU load and bot traffic on comment endpoints.",
      decision: "Route all public traffic through Cloudflare edge cache and Turnstile verification.",
      consequences: "Lower origin latency and reduced compute cost; cache purge webhook required on publish.",
      relatedObjectIds: ["obj-blogwoman", "obj-cdn"],
      updatedAt: "18th Dec 2026"
    }
  ]
};

// assets-src/vendor/data/extraSystemNodes.ts
var EXTRA_SYSTEM_SPECS = [
  // Traffic / Networking / Edge (8)
  { slug: "anycast-dns", name: "Anycast DNS (Route 53)", category: "traffic", categoryLabel: "Traffic / API", subtitle: "Geo-routed global DNS resolution with health checks", inType: "http", outType: "http", accent: "#2563eb" },
  { slug: "global-traffic-mgr", name: "Global Traffic Manager (GTM)", category: "traffic", categoryLabel: "Traffic / API", subtitle: "Multi-region failover & latency-based routing", inType: "http", outType: "http", accent: "#2563eb" },
  { slug: "nat-gateway", name: "NAT Gateway", category: "traffic", categoryLabel: "Traffic / API", subtitle: "Outbound internet access for private subnet pods", inType: "http", outType: "http", accent: "#475569" },
  { slug: "privatelink-vpn", name: "PrivateLink / VPN", category: "security", categoryLabel: "Security", subtitle: "Encrypted private network tunnel between VPCs", inType: "http", outType: "http", accent: "#4f46e5" },
  { slug: "websocket-gateway", name: "WebSocket Gateway", category: "traffic", categoryLabel: "Traffic / API", subtitle: "Persistent full-duplex realtime connections", inType: "http", outType: "event", accent: "#e8553d" },
  { slug: "sse-hub", name: "SSE Streaming Hub", category: "traffic", categoryLabel: "Traffic / API", subtitle: "Server-sent events push channel for live feeds", inType: "http", outType: "event", accent: "#e8553d" },
  { slug: "webrtc-sfu", name: "WebRTC SFU Media Server", category: "traffic", categoryLabel: "Traffic / API", subtitle: "Selective forwarding unit for video/audio calls", inType: "any", outType: "any", accent: "#2563eb" },
  { slug: "graphql-federation", name: "GraphQL Federation Router", category: "traffic", categoryLabel: "Traffic / API", subtitle: "Unified supergraph composing microservice schemas", inType: "http", outType: "http", accent: "#e8553d" },
  // Messaging / Streaming / Async (7)
  { slug: "rabbitmq-exchange", name: "RabbitMQ Exchange", category: "messaging", categoryLabel: "Messaging", subtitle: "Topic/direct AMQP routing to worker queues", inType: "any", outType: "event", accent: "#e8553d" },
  { slug: "sqs-fifo-queue", name: "SQS FIFO Queue", category: "messaging", categoryLabel: "Messaging", subtitle: "Exactly-once ordered async message buffering", inType: "any", outType: "event", accent: "#e8553d" },
  { slug: "sns-fanout", name: "SNS Pub/Sub Fan-Out", category: "messaging", categoryLabel: "Messaging", subtitle: "Broadcast events simultaneously to N subscribers", inType: "any", outType: "event", accent: "#e8553d" },
  { slug: "apache-pulsar", name: "Apache Pulsar Cluster", category: "messaging", categoryLabel: "Messaging", subtitle: "Multi-tenant geo-replicated event streaming", inType: "any", outType: "event", accent: "#e8553d" },
  { slug: "eventbridge-bus", name: "EventBridge Router", category: "messaging", categoryLabel: "Messaging", subtitle: "Schema-driven serverless event bus & rules", inType: "any", outType: "event", accent: "#e8553d" },
  { slug: "webhook-dispatcher", name: "Webhook Dispatcher", category: "messaging", categoryLabel: "Messaging", subtitle: "Signed outbound webhook delivery with backoff", inType: "any", outType: "http", accent: "#e8553d" },
  { slug: "debezium-cdc", name: "Debezium CDC Stream", category: "messaging", categoryLabel: "Messaging", subtitle: "Captures DB WAL changes into event streams", inType: "any", outType: "event", accent: "#e8553d" },
  // Databases / Storage / Search (12)
  { slug: "pgbouncer-pooler", name: "PgBouncer Connection Pool", category: "database", categoryLabel: "Database", subtitle: "Multiplexes thousands of app conns to Postgres", inType: "any", outType: "any", accent: "#d97706" },
  { slug: "read-replica-pool", name: "DB Read Replica Pool", category: "database", categoryLabel: "Database", subtitle: "Horizontally scaled async read-only replicas", inType: "any", outType: "any", accent: "#d97706" },
  { slug: "vitess-shards", name: "Vitess / Citus Shards", category: "database", categoryLabel: "Database", subtitle: "Horizontal SQL sharding across database nodes", inType: "any", outType: "any", accent: "#d97706" },
  { slug: "cockroachdb-multi", name: "CockroachDB (Multi-Region)", category: "database", categoryLabel: "Database", subtitle: "Globally distributed Raft-backed ACID SQL", inType: "any", outType: "any", accent: "#d97706" },
  { slug: "mongodb-replica", name: "MongoDB Replica Set", category: "database", categoryLabel: "Database", subtitle: "Document store with automatic primary failover", inType: "any", outType: "any", accent: "#d97706" },
  { slug: "cassandra-ring", name: "Cassandra Ring (AP)", category: "database", categoryLabel: "Database", subtitle: "Masterless wide-column high-write store", inType: "any", outType: "any", accent: "#d97706" },
  { slug: "dynamodb-global", name: "DynamoDB Global Table", category: "database", categoryLabel: "Database", subtitle: "Serverless single-digit ms key-value database", inType: "any", outType: "any", accent: "#d97706" },
  { slug: "clickhouse-olap", name: "ClickHouse OLAP", category: "database", categoryLabel: "Database", subtitle: "Columnar real-time analytics engine at petabyte scale", inType: "any", outType: "any", accent: "#2563eb" },
  { slug: "timescaledb-ts", name: "TimescaleDB (Time-Series)", category: "database", categoryLabel: "Database", subtitle: "Hypertables for metrics, IoT, and telemetry", inType: "any", outType: "any", accent: "#d97706" },
  { slug: "neo4j-graph-db", name: "Neo4j Graph Database", category: "database", categoryLabel: "Database", subtitle: "Connected social graph, fraud, & recommendations", inType: "any", outType: "any", accent: "#4f46e5" },
  { slug: "minio-s3-store", name: "S3 / MinIO Object Store", category: "storage", categoryLabel: "Storage / CDN", subtitle: "Durable blob storage for media, parquet, & backups", inType: "any", outType: "any", accent: "#d97706" },
  { slug: "glacier-archive", name: "Cold Archive (Glacier)", category: "storage", categoryLabel: "Storage / CDN", subtitle: "Low-cost long-term compliance & backup vault", inType: "any", outType: "any", accent: "#475569" },
  // Compute / Orchestration / Reliability (9)
  { slug: "k8s-ingress-nginx", name: "K8s Ingress (NGINX)", category: "compute", categoryLabel: "Compute", subtitle: "Kubernetes HTTP/HTTPS ingress controller", inType: "http", outType: "http", accent: "#059669" },
  { slug: "k8s-hpa-autoscaler", name: "K8s HPA Autoscaler", category: "compute", categoryLabel: "Compute", subtitle: "Auto-scales pod replicas on CPU/RPS spikes", inType: "any", outType: "any", accent: "#059669" },
  { slug: "istio-service-mesh", name: "Istio / Envoy Mesh", category: "compute", categoryLabel: "Compute", subtitle: "mTLS, retries, timeouts & traffic splitting", inType: "http", outType: "http", accent: "#4f46e5" },
  { slug: "serverless-lambda", name: "Serverless Functions", category: "compute", categoryLabel: "Compute", subtitle: "Event-driven auto-scaling compute (Lambda)", inType: "any", outType: "any", accent: "#059669" },
  { slug: "temporal-workflow", name: "Temporal Orchestrator", category: "reliability", categoryLabel: "Reliability", subtitle: "Durable long-running saga & retry workflows", inType: "any", outType: "any", accent: "#e8553d" },
  { slug: "distributed-cron", name: "Distributed Scheduler", category: "compute", categoryLabel: "Compute", subtitle: "Cluster-wide cron & delayed job execution", inType: "any", outType: "any", accent: "#475569" },
  { slug: "bloom-filter-gate", name: "Bloom Filter Gate", category: "caching", categoryLabel: "Caching", subtitle: "Blocks non-existent key lookups before DB hit", inType: "any", outType: "any", accent: "#0d9488" },
  { slug: "snowflake-id-gen", name: "Snowflake ID Generator", category: "compute", categoryLabel: "Compute", subtitle: "K-sorted unique 64-bit distributed ID service", inType: "any", outType: "any", accent: "#059669" },
  { slug: "etcd-leader-election", name: "Leader Election (etcd/Raft)", category: "reliability", categoryLabel: "Reliability", subtitle: "Distributed consensus & quorum coordination", inType: "any", outType: "any", accent: "#4f46e5" },
  // Observability / Security (6)
  { slug: "otel-collector", name: "OpenTelemetry Collector", category: "observability", categoryLabel: "Observability", subtitle: "Unified ingestion for traces, metrics & logs", inType: "any", outType: "any", accent: "#059669" },
  { slug: "jaeger-tracing", name: "Jaeger Distributed Trace", category: "observability", categoryLabel: "Observability", subtitle: "End-to-end request span & waterfall latency", inType: "any", outType: "any", accent: "#059669" },
  { slug: "grafana-alerting", name: "Grafana Dashboards & SLO", category: "observability", categoryLabel: "Observability", subtitle: "Error budgets, burn-rate & PagerDuty alerts", inType: "any", outType: "any", accent: "#059669" },
  { slug: "hashicorp-vault", name: "Secrets Vault (KMS)", category: "security", categoryLabel: "Security", subtitle: "Dynamic secret rotation, encryption & PKI", inType: "any", outType: "any", accent: "#4f46e5" },
  { slug: "oauth2-oidc-idp", name: "OAuth2 / OIDC Provider", category: "security", categoryLabel: "Security", subtitle: "Identity federation, refresh tokens & MFA", inType: "http", outType: "http", accent: "#4f46e5" },
  { slug: "saml-sso-broker", name: "SAML SSO Broker", category: "security", categoryLabel: "Security", subtitle: "Enterprise single sign-on identity bridge", inType: "http", outType: "http", accent: "#4f46e5" }
];
var EXTRA_SYSTEM_NODES = EXTRA_SYSTEM_SPECS.map((s, idx) => ({
  index: 243 + idx,
  slug: s.slug,
  file: `${s.slug}.svg`,
  name: s.name,
  subtitle: s.subtitle,
  group: "system-design",
  category: s.category,
  categoryLabel: s.categoryLabel,
  mode: "executable",
  accent: s.accent ?? "#2563eb",
  viewBox: "0 0 240 160",
  handles: { target: [9, 76], source: [231, 76] },
  ports: {
    inputs: [{ id: "in", dataType: s.inType ?? "http" }],
    outputs: [{ id: "out", dataType: s.outType ?? "http" }]
  }
}));

// assets-src/vendor/data/svgRegistry.ts
var PORT_COMPAT = {
  http: ["http", "json", "event", "grpc"],
  grpc: ["grpc", "http", "json"],
  json: ["json", "http", "event", "text", "tabular", "sql"],
  event: ["event", "json", "http", "tabular"],
  sql: ["sql", "json", "tabular", "event"],
  binary: ["binary", "text", "image", "audio", "tabular"],
  text: ["text", "json", "embedding", "tensor"],
  tabular: ["tabular", "tensor", "json", "event"],
  tensor: ["tensor", "tabular", "image", "json"],
  embedding: ["embedding", "tensor", "json", "text"],
  image: ["image", "tensor", "binary", "json", "text"],
  audio: ["audio", "tensor", "text", "binary"]
};
function arePortsCompatible(outType, inType) {
  if (!outType || !inType) return true;
  if (outType === inType) return true;
  const allowed = PORT_COMPAT[outType];
  return allowed ? allowed.includes(inType) : true;
}
function validateDiagramGraph(diagram, allObjects, allConnections) {
  const placedIds = new Set(diagram.placements.map((p) => p.objectId));
  const objMap = new Map(allObjects.map((o) => [o.id, o]));
  const visibleEdges = allConnections.filter(
    (c) => placedIds.has(c.sourceId) && placedIds.has(c.targetId)
  );
  const invalidEdgeIds = /* @__PURE__ */ new Set();
  const errors = [];
  for (const edge of visibleEdges) {
    const src = objMap.get(edge.sourceId);
    const tgt = objMap.get(edge.targetId);
    if (!src || !tgt) continue;
    if (!arePortsCompatible(src.outPortType, tgt.inPortType)) {
      invalidEdgeIds.add(edge.id);
      errors.push({
        id: `port-${edge.id}`,
        edgeId: edge.id,
        message: `Port mismatch: ${src.name} (${src.outPortType}) \u2192 ${tgt.name} (${tgt.inPortType})`
      });
    }
  }
  const adj = /* @__PURE__ */ new Map();
  for (const edge of visibleEdges) {
    const list = adj.get(edge.sourceId) ?? [];
    list.push(edge.targetId);
    adj.set(edge.sourceId, list);
  }
  const color = /* @__PURE__ */ new Map();
  const cycleObjectIds = /* @__PURE__ */ new Set();
  const stack = [];
  const dfs = (u) => {
    color.set(u, 1);
    stack.push(u);
    for (const v of adj.get(u) ?? []) {
      const vc = color.get(v) ?? 0;
      if (vc === 1) {
        const idx = stack.indexOf(v);
        for (let i = idx; i < stack.length; i++) cycleObjectIds.add(stack[i]);
      } else if (vc === 0) {
        dfs(v);
      }
    }
    stack.pop();
    color.set(u, 2);
  };
  for (const id of placedIds) {
    if ((color.get(id) ?? 0) === 0) dfs(id);
  }
  if (cycleObjectIds.size > 0) {
    const names = [...cycleObjectIds].map((id) => objMap.get(id)?.name ?? id).slice(0, 3).join(", ");
    errors.push({
      id: "cycle-warning",
      message: `Cycle detected involving: ${names} (mark as feedback loop if intentional)`
    });
  }
  return {
    valid: errors.length === 0,
    invalidEdgeIds,
    cycleObjectIds,
    errors
  };
}

// assets-src/vendor/simulation/engine.ts
var TRAFFIC_PATTERNS = [
  {
    id: "steady",
    label: "Steady",
    peakFactor: 1,
    curve: [0.95, 1, 0.98, 1.02, 1, 0.99, 1.01, 1, 0.97, 1, 1.02, 0.99],
    description: "Constant uniform traffic across the entire test window."
  },
  {
    id: "ramp_up",
    label: "Ramp-Up",
    peakFactor: 1.25,
    curve: [0.15, 0.25, 0.35, 0.48, 0.6, 0.72, 0.85, 0.95, 1.05, 1.15, 1.22, 1.25],
    description: "Gradual traffic growth to identify the exact breaking point."
  },
  {
    id: "spike_burst",
    label: "Spike Burst",
    peakFactor: 1.85,
    curve: [0.35, 0.38, 0.42, 1.85, 1.6, 0.7, 0.42, 0.4, 1.4, 0.95, 0.45, 0.4],
    description: "Sudden flash-sale bursts hitting caches, queues, and rate limiters."
  },
  {
    id: "diurnal_wave",
    label: "Daily Wave",
    peakFactor: 1.35,
    curve: [0.3, 0.45, 0.7, 0.95, 1.2, 1.35, 1.25, 1.05, 0.9, 1.1, 0.8, 0.4],
    description: "Smooth day/night active user wave simulating real production cycles."
  },
  {
    id: "thundering_herd",
    label: "Thundering Herd",
    peakFactor: 2.2,
    curve: [0.25, 0.28, 2.2, 2, 1.4, 0.6, 0.3, 0.28, 2.1, 1.5, 0.65, 0.35],
    description: "Simultaneous retry storm when caches expire or clients reconnect."
  }
];
var PAYLOAD_SIZES = [
  { id: "1kb", label: "1 KB JSON", latencyFactor: 1, capFactor: 1 },
  { id: "50kb", label: "50 KB Media", latencyFactor: 1.45, capFactor: 0.72 },
  { id: "2mb", label: "2 MB Upload", latencyFactor: 2.6, capFactor: 0.38 }
];
var DEFAULT_REQUEST_PROFILE = {
  pattern: "steady",
  readRatio: 80,
  payloadSize: "1kb"
};
var SIM_SCENARIOS = [
  {
    id: "normal",
    label: "Baseline Traffic",
    shortLabel: "Normal",
    defaultUsers: 250,
    description: "Steady-state production traffic to verify latency and flow."
  },
  {
    id: "users_1k",
    label: "1,000 Concurrent Users",
    shortLabel: "1K Users",
    defaultUsers: 1e3,
    description: "Tests whether your current replicas, cache, and DB handle 1K users without crashing."
  },
  {
    id: "flash_spike",
    label: "Flash Sale Spike (10K)",
    shortLabel: "10K Spike",
    defaultUsers: 1e4,
    description: "Sudden 10x traffic surge to test rate limiters, queues, and autoscaling."
  },
  {
    id: "cache_failure",
    label: "Cache Outage (Stampede)",
    shortLabel: "Cache Down",
    defaultUsers: 1500,
    description: "Disables cache/CDN nodes (0% hit rate) to expose DB thundering-herd crashes."
  },
  {
    id: "db_crash",
    label: "Database Crash (Chaos)",
    shortLabel: "DB Crash",
    defaultUsers: 1e3,
    description: "Takes down primary DB nodes to check blast radius & circuit breaker protection."
  },
  {
    id: "ddos_flood",
    label: "DDoS / Bot Flood (25K)",
    shortLabel: "DDoS 25K",
    defaultUsers: 25e3,
    description: "Malicious traffic flood testing WAF, CDN edge absorption, and Rate Limiter shedding."
  }
];
function detectNodeRole(obj) {
  const s = `${obj.svgSlug ?? ""} ${obj.name} ${obj.registryCategory ?? ""} ${obj.kind}`.toLowerCase();
  if (/(cdn|edge|cloudflare|fastly)/.test(s)) return "cdn";
  if (/(waf|firewall|ddos|shield)/.test(s)) return "waf";
  if (/(load.?balanc|\blb\b|reverse.?proxy|ingress)/.test(s)) return "lb";
  if (/(rate.?limit|throttl|token.?bucket|leaky.?bucket|quota)/.test(s)) return "rate_limiter";
  if (/(circuit.?break|bulkhead)/.test(s)) return "circuit_breaker";
  if (/(auth|oauth|jwt|oidc|sso|iam)/.test(s)) return "auth";
  if (/(gateway|api.?gateway|kong|envoy|graphql|rest|grpc)/.test(s)) return "gateway";
  if (/(cache|redis|memcache)/.test(s)) return "cache";
  if (/(kafka|rabbit|sqs|sns|queue|broker|pubsub|pub.?sub|dlq|dead.?letter|stream|event)/.test(s)) return "queue";
  if (/(vector|qdrant|pinecone|weaviate|milvus|faiss|chroma)/.test(s)) return "vector_db";
  if (/(database|postgres|mysql|mongo|sql|dynamo|cassandra|spanner|sqlite)/.test(s)) return "database";
  if (/(storage|s3|blob|bucket|hdfs)/.test(s)) return "storage";
  if (/(search|elastic|solr|opensearch)/.test(s)) return "search";
  if (/(llm|gpt|claude|gemini|transformer|rag|agent|model|inference|bot)/.test(s)) return "llm";
  if (/(monitor|metric|log|trace|observ|prometh|grafana|alert|apm)/.test(s)) return "monitoring";
  if (/(person|client|user|reader|author|browser|mobile)/.test(s)) return "client";
  return "service";
}
function getDefaultSimConfig(obj) {
  const role = detectNodeRole(obj);
  switch (role) {
    case "cdn":
      return { capacityRps: 6e4, replicas: 4, baseLatencyMs: 6, cacheHitRate: 0.65, autoScale: true };
    case "waf":
      return { capacityRps: 35e3, replicas: 2, baseLatencyMs: 4, autoScale: true };
    case "lb":
      return { capacityRps: 25e3, replicas: 2, baseLatencyMs: 3, autoScale: true };
    case "rate_limiter":
      return { capacityRps: 8e3, replicas: 2, baseLatencyMs: 2, autoScale: false };
    case "gateway":
      return { capacityRps: 6e3, replicas: 2, baseLatencyMs: 8, autoScale: false };
    case "auth":
      return { capacityRps: 3500, replicas: 2, baseLatencyMs: 14, autoScale: false };
    case "cache":
      return { capacityRps: 18e3, replicas: 2, baseLatencyMs: 2, cacheHitRate: 0.8, autoScale: false };
    case "queue":
      return { capacityRps: 3e4, replicas: 3, baseLatencyMs: 5, autoScale: true };
    case "circuit_breaker":
      return { capacityRps: 15e3, replicas: 1, baseLatencyMs: 1, autoScale: true };
    case "database":
      return { capacityRps: 500, replicas: 1, baseLatencyMs: 18, autoScale: false };
    case "vector_db":
      return { capacityRps: 750, replicas: 1, baseLatencyMs: 28, autoScale: false };
    case "storage":
      return { capacityRps: 12e3, replicas: 3, baseLatencyMs: 22, autoScale: true };
    case "search":
      return { capacityRps: 2e3, replicas: 2, baseLatencyMs: 15, autoScale: false };
    case "llm":
      return { capacityRps: 60, replicas: 2, baseLatencyMs: 420, autoScale: false };
    case "monitoring":
      return { capacityRps: 5e4, replicas: 2, baseLatencyMs: 2, autoScale: true };
    case "client":
      return { capacityRps: 5e4, replicas: 1, baseLatencyMs: 5, autoScale: true };
    case "service":
    default:
      return { capacityRps: 900, replicas: 1, baseLatencyMs: 16, autoScale: false };
  }
}
function estimateNodeMonthlyCost(role, cfg) {
  const unit = {
    cdn: 45,
    waf: 35,
    lb: 28,
    rate_limiter: 18,
    gateway: 38,
    auth: 42,
    cache: 65,
    queue: 55,
    circuit_breaker: 0,
    database: 140,
    vector_db: 180,
    storage: 25,
    search: 120,
    llm: 380,
    monitoring: 40,
    client: 0,
    service: 58
  };
  return unit[role] * Math.max(1, cfg.replicas);
}
function runArchitectureSimulation(diagram, allObjects, allConnections, scenarioId, totalUsers, requestProfile = DEFAULT_REQUEST_PROFILE) {
  const placedIds = new Set(diagram.placements.map((p) => p.objectId));
  const nodes = allObjects.filter((o) => placedIds.has(o.id) && o.kind !== "group");
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const edges = allConnections.filter(
    (c) => placedIds.has(c.sourceId) && placedIds.has(c.targetId) && nodeMap.has(c.sourceId) && nodeMap.has(c.targetId)
  );
  const incomingEdges = /* @__PURE__ */ new Map();
  const outgoingEdges = /* @__PURE__ */ new Map();
  nodes.forEach((n) => {
    incomingEdges.set(n.id, []);
    outgoingEdges.set(n.id, []);
  });
  edges.forEach((e) => {
    incomingEdges.get(e.targetId)?.push(e);
    outgoingEdges.get(e.sourceId)?.push(e);
  });
  let roots = nodes.filter((n) => (incomingEdges.get(n.id)?.length ?? 0) === 0);
  if (roots.length === 0 && nodes.length > 0) {
    roots = [nodes[0]];
  }
  const order = [];
  const visited = /* @__PURE__ */ new Set();
  const queue = roots.map((r) => r.id);
  while (queue.length > 0) {
    const id = queue.shift();
    if (visited.has(id)) continue;
    visited.add(id);
    order.push(id);
    for (const edge of outgoingEdges.get(id) ?? []) {
      if (!visited.has(edge.targetId)) queue.push(edge.targetId);
    }
  }
  nodes.forEach((n) => {
    if (!visited.has(n.id)) order.push(n.id);
  });
  const patternMeta = TRAFFIC_PATTERNS.find((p) => p.id === requestProfile.pattern) ?? TRAFFIC_PATTERNS[0];
  const payloadMeta = PAYLOAD_SIZES.find((p) => p.id === requestProfile.payloadSize) ?? PAYLOAD_SIZES[0];
  const scenarioMultiplier = scenarioId === "flash_spike" ? 1.35 : scenarioId === "ddos_flood" ? 1.6 : 1;
  const totalIncomingRps = Math.round(totalUsers * scenarioMultiplier * patternMeta.peakFactor);
  const incomingRpsByNode = /* @__PURE__ */ new Map();
  nodes.forEach((n) => incomingRpsByNode.set(n.id, 0));
  const rootShare = roots.length > 0 ? totalIncomingRps / roots.length : 0;
  roots.forEach((r) => incomingRpsByNode.set(r.id, rootShare));
  const nodeResults = {};
  const edgeResults = {};
  const trace = [];
  let step = 1;
  const pushTrace = (level, message) => {
    trace.push({ step: step++, level, message });
  };
  pushTrace(
    "info",
    `Starting "${SIM_SCENARIOS.find((s) => s.id === scenarioId)?.label ?? scenarioId}" \xB7 Pattern: ${patternMeta.label} (${requestProfile.readRatio}%R/${100 - requestProfile.readRatio}%W, ${payloadMeta.label}) \u2014 ${totalUsers.toLocaleString()} users (peak ~${totalIncomingRps.toLocaleString()} RPS).`
  );
  const forcedOfflineIds = /* @__PURE__ */ new Set();
  nodes.forEach((n) => {
    const role = detectNodeRole(n);
    if (n.runtimeState === "off") forcedOfflineIds.add(n.id);
    if (scenarioId === "cache_failure" && (role === "cache" || role === "cdn")) {
      forcedOfflineIds.add(n.id);
    }
    if (scenarioId === "db_crash" && role === "database") {
      forcedOfflineIds.add(n.id);
    }
  });
  let totalCostUsd = 0;
  for (const id of order) {
    const obj = nodeMap.get(id);
    const role = detectNodeRole(obj);
    const cfg = { ...getDefaultSimConfig(obj), ...obj.simConfig ?? {} };
    totalCostUsd += estimateNodeMonthlyCost(role, cfg);
    const rawIn = Math.round(incomingRpsByNode.get(id) ?? 0);
    const autoScaleBoost = cfg.autoScale ? 3.2 : 1;
    const effectiveCap = Math.round(
      cfg.capacityRps * Math.max(1, cfg.replicas) * autoScaleBoost * payloadMeta.capFactor
    );
    const isOffline = forcedOfflineIds.has(id);
    const outEdges = outgoingEdges.get(id) ?? [];
    let processed = 0;
    let dropped = 0;
    let status = "healthy";
    let note;
    let util = effectiveCap > 0 ? rawIn / effectiveCap * 100 : 0;
    let latencyMs = Math.round(cfg.baseLatencyMs * payloadMeta.latencyFactor);
    let errorRatePct = 0;
    if (isOffline) {
      status = "offline";
      dropped = rawIn;
      processed = 0;
      util = 0;
      latencyMs = 0;
      errorRatePct = rawIn > 0 ? 100 : 0;
      note = scenarioId === "cache_failure" && (role === "cache" || role === "cdn") ? "Cache offline \u2014 100% miss rate (stampede)" : scenarioId === "db_crash" && role === "database" ? "Primary DB killed (chaos)" : "Node turned OFF";
      if (rawIn > 0) {
        pushTrace("error", `${obj.name} is OFFLINE \u2014 ${rawIn.toLocaleString()} RPS failed (${note}).`);
      }
    } else if (role === "rate_limiter" && rawIn > effectiveCap) {
      processed = effectiveCap;
      dropped = rawIn - effectiveCap;
      util = 98;
      latencyMs = cfg.baseLatencyMs + 3;
      errorRatePct = Number((dropped / Math.max(1, rawIn) * 100).toFixed(1));
      status = "shedding";
      note = `Rate limiting: shedding ${dropped.toLocaleString()} excess RPS (HTTP 429)`;
      pushTrace(
        "warn",
        `${obj.name} shed ${dropped.toLocaleString()} RPS cleanly (429 Too Many Requests) to protect backends.`
      );
    } else if (util >= 100) {
      processed = Math.round(effectiveCap * 0.72);
      dropped = Math.max(0, rawIn - processed);
      latencyMs = Math.round(cfg.baseLatencyMs * Math.min(28, 3 + util / 22));
      errorRatePct = Number(Math.min(99.5, dropped / Math.max(1, rawIn) * 100).toFixed(1));
      status = util >= 125 ? "crashed" : "overloaded";
      note = `${Math.round(util)}% capacity (${rawIn.toLocaleString()}/${effectiveCap.toLocaleString()} RPS)`;
      pushTrace(
        "error",
        `${obj.name} ${status.toUpperCase()} at ${Math.round(util)}% load (${rawIn.toLocaleString()} > ${effectiveCap.toLocaleString()} RPS). Dropping ${dropped.toLocaleString()} RPS.`
      );
    } else if (util >= 72) {
      processed = rawIn;
      dropped = 0;
      const queueFactor = 1 / Math.max(0.14, 1 - util / 108);
      latencyMs = Math.round(cfg.baseLatencyMs * Math.min(6, queueFactor));
      errorRatePct = Number(((util - 72) * 0.08).toFixed(1));
      status = "warning";
      note = `High load (${Math.round(util)}%) \u2014 near saturation`;
      pushTrace("warn", `${obj.name} at ${Math.round(util)}% utilization (p95 latency climbing to ~${Math.round(latencyMs * 1.9)}ms).`);
    } else {
      processed = rawIn;
      dropped = 0;
      const queueFactor = 1 / Math.max(0.35, 1 - util / 100 * 0.65);
      latencyMs = Math.round(cfg.baseLatencyMs * queueFactor);
      errorRatePct = 0;
      status = "healthy";
      if (rawIn > 0 && (role === "cache" || role === "cdn")) {
        const hitPct = Math.round((cfg.cacheHitRate ?? 0.75) * 100);
        note = `Serving ${hitPct}% cache hits`;
      }
    }
    if (role === "circuit_breaker" && !isOffline && outEdges.length > 0) {
      const hasDownstreamFault = outEdges.some((e) => forcedOfflineIds.has(e.targetId));
      if (hasDownstreamFault) {
        status = "circuit_open";
        note = "Circuit OPEN \u2014 fast-failing to prevent cascade";
        pushTrace("warn", `${obj.name} tripped OPEN to isolate downstream fault.`);
      }
    }
    const p95LatencyMs2 = status === "offline" ? 0 : status === "crashed" ? Math.round(latencyMs * 2.6) : Math.round(latencyMs * (1.45 + util / 180));
    const suggestedState = isOffline ? "off" : status === "crashed" || status === "overloaded" ? "error" : "active";
    nodeResults[id] = {
      objectId: id,
      name: obj.name,
      role,
      incomingRps: rawIn,
      processedRps: processed,
      droppedRps: dropped,
      effectiveCapacityRps: effectiveCap,
      utilizationPct: Math.round(util),
      latencyMs,
      p95LatencyMs: p95LatencyMs2,
      errorRatePct,
      status,
      suggestedState,
      monthlyCostUsd: estimateNodeMonthlyCost(role, cfg),
      note
    };
    if (outEdges.length > 0) {
      let outboundRps = processed;
      if (isOffline && (role === "cache" || role === "cdn")) {
        outboundRps = rawIn;
      } else if (!isOffline && (role === "cache" || role === "cdn")) {
        const readFrac = Math.min(1, Math.max(0, requestProfile.readRatio / 100));
        const effectiveHitRate = (cfg.cacheHitRate ?? 0.78) * readFrac;
        outboundRps = Math.round(processed * (1 - effectiveHitRate));
        if (rawIn > 0) {
          pushTrace(
            "ok",
            `${obj.name} absorbed ${Math.round(rawIn * effectiveHitRate).toLocaleString()} read RPS (${Math.round(effectiveHitRate * 100)}% effective hit), forwarding ${outboundRps.toLocaleString()} miss/write RPS.`
          );
        }
      }
      const dataEdges = outEdges.filter((e) => detectNodeRole(nodeMap.get(e.targetId)) !== "monitoring");
      const monitorEdges = outEdges.filter((e) => detectNodeRole(nodeMap.get(e.targetId)) === "monitoring");
      monitorEdges.forEach((e) => {
        const prev = incomingRpsByNode.get(e.targetId) ?? 0;
        incomingRpsByNode.set(e.targetId, prev + rawIn * 0.25);
        edgeResults[e.id] = {
          connectionId: e.id,
          sourceId: e.sourceId,
          targetId: e.targetId,
          rps: Math.round(rawIn * 0.25),
          status: status === "offline" ? "offline" : "healthy"
        };
      });
      const share = dataEdges.length === 0 ? 0 : role === "lb" ? outboundRps / dataEdges.length : dataEdges.length > 1 ? outboundRps * (0.72 / dataEdges.length + 0.28 / Math.max(2, dataEdges.length)) : outboundRps;
      dataEdges.forEach((e) => {
        const edgeRps = Math.round(share);
        const prev = incomingRpsByNode.get(e.targetId) ?? 0;
        incomingRpsByNode.set(e.targetId, prev + edgeRps);
        edgeResults[e.id] = {
          connectionId: e.id,
          sourceId: e.sourceId,
          targetId: e.targetId,
          rps: edgeRps,
          status: isOffline && !(role === "cache" || role === "cdn") ? "offline" : status === "crashed" || status === "overloaded" ? "overloaded" : status === "warning" || status === "shedding" ? "warning" : "healthy"
        };
      });
    }
  }
  const findings = [];
  const rolesPresent = new Set(nodes.map((n) => detectNodeRole(n)));
  nodes.forEach((n) => {
    const res = nodeResults[n.id];
    const cfg = { ...getDefaultSimConfig(n), ...n.simConfig ?? {} };
    if (res.status === "offline" && res.incomingRps > 0) {
      findings.push({
        id: `offline-${n.id}`,
        severity: "critical",
        title: `${n.name} is OFFLINE (${res.droppedRps.toLocaleString()} RPS impacted)`,
        detail: res.note ?? "Node is unreachable. Downstream traffic is failing or triggering stampedes.",
        targetObjectId: n.id
      });
    } else if (res.status === "crashed" || res.status === "overloaded") {
      const targetReplicas = Math.max(
        cfg.replicas + 1,
        Math.ceil(res.incomingRps / Math.max(1, cfg.capacityRps) * 1.35)
      );
      findings.push({
        id: `overload-${n.id}`,
        severity: "critical",
        title: `${n.name} ${res.status === "crashed" ? "CRASHED" : "Overloaded"} (${res.utilizationPct}%)`,
        detail: `Receiving ${res.incomingRps.toLocaleString()} RPS vs ${res.effectiveCapacityRps.toLocaleString()} RPS capacity. Scale replicas to ${targetReplicas}x or enable auto-scale.`,
        targetObjectId: n.id,
        fixAction: {
          label: `Scale to ${targetReplicas}\xD7`,
          objectId: n.id,
          patch: { replicas: targetReplicas, autoScale: true }
        }
      });
    } else if (cfg.replicas <= 1 && ["database", "service", "gateway", "lb", "auth", "vector_db"].includes(res.role) && res.incomingRps > 0) {
      findings.push({
        id: `spof-${n.id}`,
        severity: "warning",
        title: `SPOF: ${n.name} runs on 1 replica`,
        detail: `If this single instance crashes, downstream traffic stops. Add redundancy (2+ replicas).`,
        targetObjectId: n.id,
        fixAction: {
          label: "Set 2\xD7 Replicas",
          objectId: n.id,
          patch: { replicas: 2 }
        }
      });
    }
  });
  if (nodes.length >= 2 && !rolesPresent.has("rate_limiter") && !rolesPresent.has("waf")) {
    findings.push({
      id: "missing-rl",
      severity: "warning",
      title: "No Rate Limiter / WAF detected",
      detail: "Traffic spikes or DDoS floods can hit core services directly. Add a Rate Limiter (Token Bucket) or WAF."
    });
  }
  if (rolesPresent.has("database") && !rolesPresent.has("cache")) {
    findings.push({
      id: "missing-cache",
      severity: "warning",
      title: "Database has no Cache layer",
      detail: "Adding Redis/Cache in front of your DB typically cuts read RPS by 70\u201385% and slashes p95 latency."
    });
  }
  if (rolesPresent.has("service") && !rolesPresent.has("circuit_breaker")) {
    findings.push({
      id: "missing-cb",
      severity: "warning",
      title: "No Circuit Breaker for cascading faults",
      detail: "Add a Circuit Breaker before external calls or databases so outages fail fast instead of exhausting threads."
    });
  }
  if (nodes.length >= 3 && !rolesPresent.has("monitoring")) {
    findings.push({
      id: "missing-obs",
      severity: "warning",
      title: "No Observability / Metrics node",
      detail: "Add Monitoring / Tracing so architects can track p95 latency, error budgets, and SLA alerts."
    });
  }
  if (findings.filter((f) => f.severity === "critical").length === 0 && nodes.length > 0) {
    findings.push({
      id: "passed-load",
      severity: "good",
      title: `Passed ${totalUsers.toLocaleString()} users load check`,
      detail: "No nodes crashed or went offline under the current traffic profile."
    });
  }
  const allRes = Object.values(nodeResults);
  const crashedCount = allRes.filter((r) => r.status === "crashed" || r.status === "overloaded").length;
  const warningCount = allRes.filter((r) => r.status === "warning" || r.status === "shedding" || r.status === "circuit_open").length;
  const healthyCount = allRes.filter((r) => r.status === "healthy").length;
  const offlineFaultCount = allRes.filter((r) => r.status === "offline" && r.incomingRps > 0).length;
  const totalDropped = allRes.reduce((sum, r) => sum + r.droppedRps, 0);
  const effectiveErrorPct = totalIncomingRps > 0 ? Number(Math.min(100, totalDropped / Math.max(1, totalIncomingRps) * 100).toFixed(1)) : 0;
  const throughputRps = Math.max(0, totalIncomingRps - Math.min(totalIncomingRps, totalDropped));
  const availabilityPct = Number(Math.max(0, 100 - effectiveErrorPct).toFixed(2));
  const leafLatencies = allRes.filter((r) => r.incomingRps > 0 && r.status !== "offline").map((r) => r.latencyMs);
  const p50LatencyMs = leafLatencies.reduce((a, b) => a + b, 0) > 0 ? Math.round(leafLatencies.reduce((a, b) => a + b, 0) / Math.max(1, Math.sqrt(leafLatencies.length))) : 0;
  const p95LatencyMs = Math.round(p50LatencyMs * (crashedCount > 0 ? 2.4 : warningCount > 0 ? 1.75 : 1.4));
  const p99LatencyMs = Math.round(p95LatencyMs * 1.38);
  const verdict = crashedCount > 0 || offlineFaultCount > 0 || effectiveErrorPct >= 15 ? "CRASHED" : warningCount > 0 || effectiveErrorPct > 1 ? "DEGRADED" : "PASS";
  pushTrace(
    verdict === "PASS" ? "ok" : verdict === "DEGRADED" ? "warn" : "error",
    `Result: ${verdict} \u2014 ${availabilityPct}% availability, p95 ~${p95LatencyMs}ms, ${effectiveErrorPct}% error rate, est. $${totalCostUsd.toLocaleString()}/mo.`
  );
  const timeline = patternMeta.curve.map((factor, i) => {
    const rps = Math.round(totalUsers * scenarioMultiplier * factor);
    const ratio = totalIncomingRps > 0 ? rps / totalIncomingRps : 0;
    const lat = Math.round(Math.max(4, p95LatencyMs * (0.55 + ratio * 0.65)));
    const err = ratio > 0.72 ? Math.round(effectiveErrorPct * Math.min(1.15, ratio)) : 0;
    return { t: `${(i + 1) * 5}s`, rps, latencyMs: lat, errors: err };
  });
  return {
    scenarioId,
    totalUsers,
    verdict,
    availabilityPct,
    throughputRps,
    droppedRps: totalDropped,
    errorRatePct: effectiveErrorPct,
    p50LatencyMs,
    p95LatencyMs,
    p99LatencyMs,
    monthlyCostUsd: totalCostUsd,
    crashedCount,
    warningCount,
    healthyCount,
    nodeResults,
    edgeResults,
    findings,
    trace,
    timeline,
    requestProfile,
    peakRps: totalIncomingRps,
    ranAt: (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
  };
}
function buildProductionTemplate() {
  const mk = (id, name, svgSlug, registryCategory, subtitle, simConfig, inPortType = "http", outPortType = "http") => ({
    id,
    name,
    kind: "system",
    level: 2,
    description: subtitle,
    status: "live",
    tags: ["system-design", "production"],
    technology: [registryCategory, "Sim"],
    links: [],
    updatedAt: "Today",
    svgSlug,
    runtimeState: "active",
    nodeMode: "executable",
    inPortType,
    outPortType,
    registryCategory,
    registryGroup: "system-design",
    simConfig
  });
  const objects = [
    mk("prod-cdn", "Cloudflare CDN / WAF", "cdn-edge", "Storage / CDN", "Edge cache & DDoS absorption", { capacityRps: 18e3, replicas: 2, baseLatencyMs: 6, cacheHitRate: 0.35, autoScale: true }),
    mk("prod-lb", "Load Balancer (L4/L7)", "load-balancer", "Traffic / API", "Distributes traffic across gateways", { capacityRps: 6e3, replicas: 2, baseLatencyMs: 3, autoScale: false }),
    mk("prod-rl", "Rate Limiter (Token Bucket)", "rate-limiter", "Traffic / API", "Protects backend from burst/DDoS", { capacityRps: 4200, replicas: 2, baseLatencyMs: 2, autoScale: false }),
    mk("prod-gw", "API Gateway", "api-gateway", "Traffic / API", "Routing, TLS termination, versioning", { capacityRps: 2400, replicas: 2, baseLatencyMs: 7, autoScale: false }),
    mk("prod-auth", "Auth Gateway (JWT)", "auth-gateway", "Security", "OAuth2/JWT verification & RBAC", { capacityRps: 2e3, replicas: 2, baseLatencyMs: 10, autoScale: false }),
    mk("prod-svc", "Core API Service", "stateless-service", "Compute", "Horizontally scalable stateless pods", { capacityRps: 800, replicas: 3, baseLatencyMs: 14, autoScale: false }),
    mk("prod-cb", "Circuit Breaker", "circuit-breaker", "Reliability", "Prevents cascading DB outages", { capacityRps: 9e3, replicas: 2, baseLatencyMs: 1, autoScale: true }),
    mk("prod-cache", "Redis Cache Cluster", "redis-cache", "Caching", "80% read offload cache layer", { capacityRps: 5e3, replicas: 2, baseLatencyMs: 2, cacheHitRate: 0.8, autoScale: false }),
    mk("prod-db", "PostgreSQL Primary + Replica", "postgres-db", "Database", "ACID relational persistence", { capacityRps: 450, replicas: 2, baseLatencyMs: 18, autoScale: false }, "any", "rows"),
    mk("prod-mq", "Kafka Event Bus", "kafka-broker", "Messaging", "Async jobs & decoupled events", { capacityRps: 12e3, replicas: 3, baseLatencyMs: 5, autoScale: true }, "any", "event"),
    mk("prod-obs", "Metrics & Tracing", "prometheus-metrics", "Observability", "Prometheus + OTel latency alerts", { capacityRps: 25e3, replicas: 2, baseLatencyMs: 2, autoScale: true }, "any", "alert")
  ];
  const placements = [
    { objectId: "prod-cdn", x: 60, y: 240, width: 144, height: 132 },
    { objectId: "prod-lb", x: 250, y: 240, width: 144, height: 132 },
    { objectId: "prod-rl", x: 440, y: 240, width: 144, height: 132 },
    { objectId: "prod-gw", x: 630, y: 240, width: 144, height: 132 },
    { objectId: "prod-auth", x: 630, y: 70, width: 144, height: 132 },
    { objectId: "prod-svc", x: 825, y: 240, width: 144, height: 132 },
    { objectId: "prod-cb", x: 1015, y: 150, width: 144, height: 132 },
    { objectId: "prod-cache", x: 1200, y: 150, width: 144, height: 132 },
    { objectId: "prod-db", x: 1385, y: 150, width: 144, height: 132 },
    { objectId: "prod-mq", x: 1015, y: 345, width: 144, height: 132 },
    { objectId: "prod-obs", x: 1200, y: 345, width: 144, height: 132 }
  ];
  const link = (id, sourceId, targetId, label) => ({
    id,
    sourceId,
    targetId,
    label,
    description: "",
    technology: [],
    direction: "one-way",
    status: "live",
    tags: ["prod"]
  });
  const connections = [
    link("pc-1", "prod-cdn", "prod-lb", "Edge HTTPS"),
    link("pc-2", "prod-lb", "prod-rl", "Route"),
    link("pc-3", "prod-rl", "prod-gw", "Allowed"),
    link("pc-4", "prod-gw", "prod-auth", "Verify JWT"),
    link("pc-5", "prod-gw", "prod-svc", "Proxy /v1"),
    link("pc-6", "prod-svc", "prod-cb", "Guard"),
    link("pc-7", "prod-cb", "prod-cache", "Read"),
    link("pc-8", "prod-cache", "prod-db", "Miss \u2192 SQL"),
    link("pc-9", "prod-svc", "prod-mq", "Publish"),
    link("pc-10", "prod-svc", "prod-obs", "Telemetry")
  ];
  return { objects, connections, placements };
}

// assets-src/runner.ts
function pickDiagram(landscape, diagramId) {
  const diagrams = landscape?.diagrams ?? [];
  return diagrams.find((d) => d.id === diagramId) ?? diagrams[0];
}
async function main() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  const { command, payload } = JSON.parse(raw || "{}");
  let result;
  switch (command) {
    case "initial":
      result = INITIAL_LANDSCAPE;
      break;
    case "sample_patch":
      result = SAMPLE_LANDSCAPE_PATCH;
      break;
    case "kinds":
      result = OBJECT_KINDS;
      break;
    case "extra_nodes":
      result = EXTRA_SYSTEM_NODES;
      break;
    case "template":
      result = buildProductionTemplate();
      break;
    case "simulate": {
      const landscape = payload.landscape;
      const diagram = pickDiagram(landscape, payload.diagramId);
      if (!diagram) throw new Error("Landscape has no diagrams");
      result = runArchitectureSimulation(
        diagram,
        landscape.objects ?? [],
        landscape.connections ?? [],
        payload.scenarioId ?? "users_1k",
        Number(payload.totalUsers ?? 1e3),
        payload.requestProfile
      );
      break;
    }
    case "validate": {
      const landscape = payload.landscape;
      const diagrams = payload.diagramId ? [pickDiagram(landscape, payload.diagramId)] : landscape?.diagrams ?? [];
      result = diagrams.map((diagram) => {
        const v = validateDiagramGraph(diagram, landscape.objects ?? [], landscape.connections ?? []);
        return {
          diagramId: diagram.id,
          name: diagram.name,
          valid: v.valid,
          errors: v.errors,
          invalidEdgeIds: [...v.invalidEdgeIds],
          cycleObjectIds: [...v.cycleObjectIds]
        };
      });
      break;
    }
    default:
      throw new Error(`Unknown command: ${command}`);
  }
  process.stdout.write(JSON.stringify({ ok: true, result }));
}
main().catch((err) => {
  process.stdout.write(JSON.stringify({ ok: false, error: String(err?.message ?? err) }));
  process.exitCode = 1;
});
