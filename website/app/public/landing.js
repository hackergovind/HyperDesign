(() => {
  'use strict';

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ------------------------------------------------------------------
     1. Sticky Header & Scroll Spy
     ------------------------------------------------------------------ */
  const header = $('#siteHeader');
  const navLinks = $$('.nav-links a[href^="#"]');
  const spyTargets = navLinks.map(a => ({ a, el: $(a.getAttribute('href')) })).filter(x => x.el);

  function updateHeader() {
    header?.classList.toggle('scrolled', window.scrollY > 10);
    if (window.scrollY < 240) navLinks.forEach(l => l.classList.remove('active'));
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if ('IntersectionObserver' in window && spyTargets.length) {
    const spyIO = new IntersectionObserver(entries => {
      if (window.scrollY < 240) return;
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const m = spyTargets.find(t => t.el === entry.target);
        if (!m) return;
        navLinks.forEach(l => l.classList.remove('active'));
        m.a.classList.add('active');
      });
    }, { rootMargin: '-38% 0px -54% 0px' });
    spyTargets.forEach(t => spyIO.observe(t.el));
  }

  /* ------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------ */
  const navToggle = $('#navToggle');
  const drawer = $('#mobileDrawer');
  const drawerClose = $('#drawerClose');
  const drawerBg = $('#drawerBg');
  let lastFocus = null;

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    navToggle?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      lastFocus = document.activeElement;
      drawerClose?.focus();
    } else if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
      lastFocus = null;
    }
  }
  navToggle?.addEventListener('click', () => setDrawer(true));
  drawerClose?.addEventListener('click', () => setDrawer(false));
  drawerBg?.addEventListener('click', () => setDrawer(false));
  $$('.drawer-links a, .drawer-cta a').forEach(a => a.addEventListener('click', () => setDrawer(false)));

  /* ------------------------------------------------------------------
     3. Scroll Reveals (with immediate viewport & hashchange guard)
     ------------------------------------------------------------------ */
  const reveals = $$('.reveal');
  if (RM || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('in'));
  } else {
    const revealVisible = () => {
      const vh = window.innerHeight || 900;
      reveals.forEach(el => {
        if (el.classList.contains('in')) return;
        if (el.getBoundingClientRect().top < vh * 1.08) el.classList.add('in');
      });
    };
    const revIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    reveals.forEach(el => revIO.observe(el));
    revealVisible();
    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealVisible, 60));
  }

  /* ------------------------------------------------------------------
     4. Neural-Network Dropout Layer Animation for Hero Graph
     ------------------------------------------------------------------ */
  const dropoutSvg = $('#dropoutGraph');
  if (dropoutSvg && !RM) {
    const layerA = ['auth', 'core', 'kafka'];
    const layerB = ['redis', 'pg', 'obs'];
    const nodeEls = Object.fromEntries($$('.net-node[data-node]', dropoutSvg).map(el => [el.dataset.node, el]));
    const edgeEls = $$('.net-edge[data-edge]', dropoutSvg);

    const patterns = [
      new Set(['auth', 'obs']),
      new Set(['kafka', 'pg']),
      new Set(['auth', 'redis']),
      new Set(['kafka', 'obs']),
      new Set(['core', 'obs']),
      new Set(['auth', 'pg']),
      new Set([]),
    ];

    let step = 0;
    let paused = false;

    function applyDropout(dropped) {
      [...layerA, ...layerB].forEach(id => {
        nodeEls[id]?.classList.toggle('is-dropped', dropped.has(id));
      });
      edgeEls.forEach(edge => {
        const [from, to] = edge.dataset.edge.split('-');
        edge.classList.toggle('is-dropped', dropped.has(from) || dropped.has(to));
      });
    }

    dropoutSvg.addEventListener('mouseenter', () => { paused = true; applyDropout(new Set()); });
    dropoutSvg.addEventListener('mouseleave', () => { paused = false; });

    const tick = () => {
      if (paused || document.hidden) return;
      applyDropout(patterns[step % patterns.length]);
      step++;
    };

    // Start with a subtle dropout pass quickly so motion is noticeable right away
    setTimeout(tick, 900);
    setInterval(tick, 1900);
  }

  /* ------------------------------------------------------------------
     5. Six Live HyperDesign Demo Blueprints
     ------------------------------------------------------------------ */
  const BLUEPRINTS = [
    {
      id: 'demo-ecommerce',
      tag: 'Commerce',
      title: 'E-commerce Marketplace',
      desc: 'Catalog, Redis cart cache, atomic inventory reservation, idempotent checkout & outbox CDC.',
      nodes: 11,
      links: 12,
      flow: [['API GW', 16, 46, '#141413'], ['Catalog', 116, 18, '#52514d'], ['Redis', 116, 74, '#859700'], ['Checkout', 216, 46, '#141413'], ['Order DB', 316, 22, '#52514d'], ['Kafka', 316, 74, '#859700']],
      edges: [[0, 1], [0, 2], [0, 3], [1, 2], [3, 4], [4, 5]],
      steps: [
        'Buyer browses via API Gateway into Catalog & Redis Cart cache.',
        'Checkout validates identity, reserves SKU atomically & authorizes PSP payment.',
        'Order + Outbox commit in PostgreSQL; CDC streams events to Kafka.',
        'Fulfillment & Notification workers handle shipping and alerts async.'
      ],
      rel: [
        'Conditional stock holds prevent overselling during flash sales.',
        'Idempotency keys prevent double-charging on mobile retries.',
        'Circuit breaker isolates external payment gateway slowdowns.'
      ]
    },
    {
      id: 'demo-food-delivery',
      tag: 'Hyperlocal',
      title: 'Food Delivery Platform',
      desc: 'Geo-aware restaurant discovery, live courier GPS cache, order state machine & dispatch.',
      nodes: 11,
      links: 12,
      flow: [['API GW', 16, 46, '#141413'], ['Discovery', 116, 18, '#52514d'], ['Geo Redis', 116, 74, '#859700'], ['Order Svc', 216, 46, '#141413'], ['Dispatch', 316, 22, '#52514d'], ['Live Push', 316, 74, '#15803d']],
      edges: [[0, 1], [0, 2], [1, 2], [0, 3], [3, 4], [2, 4], [4, 5]],
      steps: [
        'Customer searches nearby restaurants filtered by delivery polygons.',
        'Order State Machine coordinates payment auth & merchant POS sync.',
        'Dispatch Coordinator matches fresh courier locations from Redis.',
        'Outbox CDC streams live ETA updates & SLA metrics.'
      ],
      rel: [
        'Location pings stay in Redis instead of hammering the SQL DB.',
        'CAS assignment stops two couriers from claiming one order.',
        'Retry/DLQ queues protect merchant webhook delivery.'
      ]
    },
    {
      id: 'demo-ride-booking',
      tag: 'Real-Time Geo',
      title: 'Ride Booking Platform',
      desc: 'Sub-second driver matching, surge pricing cache, trip state transitions & live tracking.',
      nodes: 11,
      links: 11,
      flow: [['Edge WAF', 16, 46, '#141413'], ['Trip API', 116, 46, '#141413'], ['Geo Index', 216, 18, '#859700'], ['Lock Svc', 216, 74, '#52514d'], ['Driver', 316, 22, '#15803d'], ['Ledger', 316, 74, '#52514d']],
      edges: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5]],
      steps: [
        'Rider requests pickup; Gateway routes to Fare & ETA service.',
        'Geo index queries nearest available drivers in real time.',
        'Dispatch lock assigns driver atomically and opens live updates.',
        'Completed trip emits settlement & receipt events via Kafka.'
      ],
      rel: [
        'High-frequency driver GPS stays decoupled from trip ledger.',
        'Distributed lock eliminates double-assignment races.',
        'WAF + Rate limiter absorb bursty peak-hour demand.'
      ]
    },
    {
      id: 'demo-booking',
      tag: 'High Contention',
      title: 'Booking & Reservation',
      desc: 'Hold-confirm seat inventory, TTL expiry locks, idempotent booking & async confirmations.',
      nodes: 11,
      links: 11,
      flow: [['API GW', 16, 46, '#141413'], ['Search', 116, 18, '#52514d'], ['Seat Hold', 116, 74, '#859700'], ['Pay Rail', 216, 74, '#52514d'], ['ACID DB', 216, 22, '#141413'], ['Tickets', 316, 46, '#15803d']],
      edges: [[0, 1], [0, 2], [2, 3], [2, 4], [3, 4], [4, 5]],
      steps: [
        'User searches slots or seats from cached read-optimized index.',
        'Seat Hold locks inventory briefly with automatic TTL expiry.',
        'Confirmed payment commits reservation atomically in SQL.',
        'Scheduler releases abandoned holds; workers send tickets.'
      ],
      rel: [
        'Two-phase hold to confirm prevents double-booked seats.',
        'Cache protects read spikes when ticket sales open.',
        'Async delivery keeps checkout fast under burst load.'
      ]
    },
    {
      id: 'demo-streaming',
      tag: 'Media & CDN',
      title: 'Video Streaming Platform',
      desc: 'Playback auth, DRM/CDN edge steering, adaptive bitrate segments & async encoding.',
      nodes: 11,
      links: 11,
      flow: [['Member', 16, 46, '#52514d'], ['Play Auth', 116, 46, '#141413'], ['CDN Edge', 216, 18, '#859700'], ['Encoder', 216, 74, '#52514d'], ['S3 Store', 316, 46, '#52514d'], ['QoE Bus', 316, 10, '#15803d']],
      edges: [[0, 1], [1, 2], [1, 3], [3, 4], [2, 5], [4, 2]],
      steps: [
        'Member hits Play; Playback API verifies entitlement & region.',
        'Steering selects a healthy nearby CDN edge & returns signed URL.',
        'Adaptive segments stream straight from edge cache.',
        'QoE telemetry flows async to analytics & health dashboards.'
      ],
      rel: [
        'Recommendations & analytics are isolated from playback start.',
        'Short-lived signed URLs protect content access.',
        'Async multi-codec encoding retries failures cleanly.'
      ]
    },
    {
      id: 'agentic-rag',
      tag: 'RAG + Agent',
      title: 'Agentic RAG & Tool Calling',
      desc: 'Chunking (1000/150), bge-small embeddings, Chroma (fetch_k=10), rerank & safety gates.',
      nodes: 12,
      links: 12,
      flow: [['Docs/VTT', 12, 18, '#52514d'], ['Chunk 1K', 108, 18, '#52514d'], ['Chroma', 208, 18, '#859700'], ['Agent', 12, 74, '#141413'], ['Retriever', 108, 74, '#52514d'], ['Reranker', 208, 74, '#859700'], ['LLM Gate', 312, 46, '#15803d']],
      edges: [[0, 1], [1, 2], [2, 4], [3, 4], [4, 5], [5, 6]],
      steps: [
        'Offline: Docs/VTT → Chunker (1000/150) → bge-small 384-d → Chroma.',
        'Online: API Gateway → Semantic Cache → Agent Router (max_steps=4).',
        'Agent calls Retriever Tool (fetch_k=10) & external SQL/API Tool.',
        'Cross-Encoder Reranker keeps top_k=5 → Grounded LLM → Safety Gate.'
      ],
      rel: [
        'Hard safety gates (tol=0.02) block scope, PII/leakage & toxicity.',
        'Quality guardrails (tol=0.05) monitor faithfulness & relevancy.',
        'Evaluate every RAG/Agent node manually via Run Bot Check.'
      ]
    }
  ];

  function miniDiagram(d) {
    const W = 82, H = 28;
    const lines = d.edges.map(([a, b]) => {
      const na = d.flow[a], nb = d.flow[b];
      if (!na || !nb) return '';
      const x1 = na[1] + W, y1 = na[2] + H / 2, x2 = nb[1], y2 = nb[2] + H / 2;
      const mx = (x1 + x2) / 2;
      return `<path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}" fill="none" stroke="#8f8d84" stroke-width="1.4" class="flow-dash"/>`;
    }).join('');
    const boxes = d.flow.map(([lbl, x, y, col]) => `
      <g>
        <rect x="${x}" y="${y}" width="${W}" height="${H}" rx="7" fill="#ffffff" stroke="${col}" stroke-width="1.3"/>
        <circle cx="${x + 10}" cy="${y + H / 2}" r="3" fill="${col}"/>
        <text x="${x + 18}" y="${y + 17.5}" font-size="9.5" font-weight="600" font-family="Geist,system-ui,sans-serif" fill="#141413">${lbl}</text>
      </g>`).join('');
    return `<div class="bp-preview" aria-hidden="true"><svg viewBox="0 0 412 118" preserveAspectRatio="xMidYMid meet">${lines}${boxes}</svg></div>`;
  }

  const bpGrid = $('#blueprintsGrid');
  if (bpGrid) {
    bpGrid.innerHTML = BLUEPRINTS.map((d, i) => `
      <article class="bp-card reveal in">
        <div class="bp-top">
          <h3 class="h3">${d.title}</h3>
          <span class="bp-tag">${d.tag}</span>
        </div>
        ${miniDiagram(d)}
        <p class="body-sm">${d.desc}</p>
        <div class="bp-meta"><span>${d.nodes} nodes</span><span>·</span><span>${d.links} links</span><span>·</span><span>No login</span></div>
        <div class="bp-actions">
          <button class="btn btn-secondary btn-sm" type="button" data-bp="${i}">Docs</button>
          <a class="btn btn-primary btn-sm" href="studio.html?demo=${encodeURIComponent(d.id)}">Open Demo →</a>
        </div>
      </article>
    `).join('');
  }

  /* ------------------------------------------------------------------
     6. Capability Modal & Blueprint Docs Modal
     ------------------------------------------------------------------ */
  const FEATURES = {
    catalog: {
      tag: 'Catalog',
      title: '284-Node Component Catalog',
      summary: 'Search and filter reusable architecture nodes by kind, category, or keyword directly in the studio or via MCP.',
      leftHead: 'Key Capabilities',
      left: ['Kinds: person, external, system, frontend, backend, api, database, bucket, bot, group', 'Typed input and output port contracts', 'Built-in technology tags and default simConfig values'],
      rightHead: 'Why It Helps',
      right: ['Eliminates drawing boxes from scratch every review', 'Standardizes icons and naming across teams', 'Keeps docs, validation, and simulation aligned'],
      meta: 'manage_catalog · 284 production nodes',
      href: 'studio.html'
    },
    simulation: {
      tag: 'Stress Engine',
      title: 'Traffic Stress Simulator',
      summary: 'Run deterministic load and outage simulations directly against the placed diagram graph.',
      leftHead: '6 Scenarios',
      left: ['normal & users_1k baseline traffic tests', 'flash_spike & ddos_flood peak burst simulations', 'cache_failure & db_crash fault-tolerance runs'],
      rightHead: 'Output Metrics',
      right: ['p50/p95 latency, throughput & estimated infra cost', 'Top bottleneck ranking with trace lines', 'Timeline chart & actionable remediation findings'],
      meta: 'run_simulation · up to 10K RPS',
      href: 'studio.html?demo=demo-ecommerce'
    },
    validation: {
      tag: 'Verification',
      title: 'Graph & Port Validation',
      summary: 'Catch broken connections, incompatible port types, and cyclic dependencies before exporting or presenting.',
      leftHead: 'Checks Performed',
      left: ['Port type mismatch detection (http, json, sql, event)', 'Invalid edge & unplaced object reporting', 'Cyclic edge detection across diagram flows'],
      rightHead: 'Benefits',
      right: ['Finds architecture bugs before implementation', 'Safe automated checks inside CI or AI agent loops', 'Cleaner Mermaid and JSON exports'],
      meta: 'manage_landscape(validate)',
      href: 'studio.html'
    },
    playback: {
      tag: 'Visualization',
      title: 'Flow Playback & Traces',
      summary: 'Step through request paths, event streams, and agent tool calls live on the canvas.',
      leftHead: 'Highlights',
      left: ['Animated packet flow along active connections', 'Interactive node inspection with production specs', 'Manual RAG & Agent safety guardrail evaluation'],
      rightHead: 'Outcomes',
      right: ['Turns design reviews into shared visual walkthroughs', 'Speeds up onboarding for new engineers', 'Highlights hot paths during incident reviews'],
      meta: 'Flow Playback Bar · Bot Check',
      href: 'studio.html?demo=agentic-rag'
    },
    export: {
      tag: 'Portability',
      title: 'Mermaid, SVG & JSON Export',
      summary: 'Turn any validated HyperDesign diagram into documentation-ready text, crisp graphics, or portable JSON.',
      leftHead: 'Formats',
      left: ['Mermaid flowchart text for PRs & READMEs', 'High-resolution vector SVG for slides & docs', 'Full landscape JSON with placed objects & edges'],
      rightHead: 'Workflow',
      right: ['Version-control architectures right inside Git', 'Share static snapshots with non-studio readers', 'Round-trip cleanly with MCP tools'],
      meta: 'export_diagram(mermaid | json)',
      href: 'studio.html'
    },
    mcp: {
      tag: 'Automation',
      title: 'Native MCP Server',
      summary: 'Wire HyperDesign directly into any MCP-compatible AI client over stdio — zero cloud backend needed.',
      leftHead: '5 Exposed Tools',
      left: ['manage_catalog & load_template', 'manage_landscape (summarize / validate / get_diagram)', 'export_diagram & run_simulation'],
      rightHead: 'Verification',
      right: ['Verified grade A 100/100 conformance', '10/10 eval pass rate', 'Runs locally with Python 3.10+ and Node.js 18+'],
      meta: 'python -m mcp_hyperdesign.server',
      href: 'studio.html'
    }
  };

  const modal = $('#infoModal');
  const modalClose = $('#modalClose');
  const modalCancel = $('#modalCancel');

  function openModal(data) {
    if (!modal || !data) return;
    lastFocus = document.activeElement;
    $('#modalTag').textContent = data.tag;
    $('#modalTitle').textContent = data.title;
    $('#modalSummary').textContent = data.summary;
    $('#modalLeftHead').textContent = data.leftHead;
    $('#modalRightHead').textContent = data.rightHead;
    $('#modalLeftList').innerHTML = data.left.map(x => `<li>${x}</li>`).join('');
    $('#modalRightList').innerHTML = data.right.map(x => `<li>${x}</li>`).join('');
    $('#modalMeta').textContent = data.meta;
    $('#modalLaunch').setAttribute('href', data.href);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal?.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
      lastFocus = null;
    }
  }

  $$('[data-bp]').forEach(btn => {
    btn.addEventListener('click', () => {
      const d = BLUEPRINTS[Number(btn.dataset.bp)];
      if (!d) return;
      openModal({
        tag: d.tag,
        title: d.title,
        summary: d.desc,
        leftHead: 'Workflow Steps',
        left: d.steps,
        rightHead: 'Reliability & Evaluation',
        right: d.rel,
        meta: `${d.nodes} nodes · ${d.links} links · No login required`,
        href: `studio.html?demo=${encodeURIComponent(d.id)}`
      });
    });
  });

  $$('[data-feat]').forEach(btn => {
    btn.addEventListener('click', () => openModal(FEATURES[btn.dataset.feat]));
  });

  modalClose?.addEventListener('click', closeModal);
  modalCancel?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  /* ------------------------------------------------------------------
     7. FAQ Accordion
     ------------------------------------------------------------------ */
  const faqItems = $$('#faqList .faq-item');
  faqItems.forEach(item => {
    const btn = $('.faq-trigger', item);
    btn?.addEventListener('click', () => {
      const open = item.getAttribute('data-open') === 'true';
      faqItems.forEach(o => {
        o.setAttribute('data-open', 'false');
        $('.faq-trigger', o)?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.setAttribute('data-open', 'true');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* Escape handler */
  window.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (modal?.classList.contains('open')) closeModal();
    else if (drawer?.classList.contains('open')) setDrawer(false);
  });
})();
