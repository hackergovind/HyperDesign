# HyperDesign MCP: agent guide

Tools for system design work in HyperDesign (SystemDesignSimulation Studio).
Everything operates on landscape JSON in memory. No network backend exists;
simulation and validation run the product's own TypeScript engine bundled
with this server, so Node.js 18+ must be installed.

## Landscape shape

A landscape is a JSON object:

- `diagrams`: array of `{id, name, level, placements: [{objectId, x, y, width, height}], flows}`.
  Only objects placed on a diagram take part in validation, export and simulation.
- `objects`: array of `{id, name, kind, level, status, svgSlug?, technology[], simConfig?}`.
  Kinds: person, external, system, frontend, backend, api, database, bucket, bot, group.
- `connections`: array of `{id, sourceId, targetId, label, direction}` where
  direction is `one-way` or `two-way`. Port types (`outPortType`, `inPortType`)
  are optional; when both sides set them, mismatches are validation errors.
- `teams`: optional array.

Start from `load_template` instead of hand-writing a landscape whenever possible.

## Tools

- `manage_catalog(operation, query, kind, group, slug)`: `list_kinds` for the
  object kinds, `search` over the 283-component catalog (filter by `kind` or
  `group`, match by `query`), `get` fetches one component by exact slug.
- `load_template(template)`: `initial` blank canvas, `sample` Blogwoman
  architecture, `production` the 10k production stack. Returns full landscape JSON.
- `manage_landscape(operation, landscape, diagram_id)`: `summarize` for counts
  and object names, `validate` for graph errors and invalid/cyclic edges,
  `get_diagram` for one diagram with its placed objects.
- `export_diagram(output_format, landscape, diagram_id)`: `mermaid` flowchart
  text or `json` with the diagram, placed objects and visible connections.
- `run_simulation(landscape, scenario, total_users, diagram_id)`: runs the
  product stress engine. Scenarios: `normal`, `users_1k`, `flash_spike`,
  `cache_failure`, `db_crash`, `ddos_flood`. Default response is a compact
  verdict summary (latencies, throughput, cost, top bottlenecks, findings);
  pass `verbose=true` for every node, edge, trace line and timeline point.

## Recipes

1. Design a new system: `load_template(sample)`, inspect it with
   `manage_landscape(summarize)`, then `run_simulation` to check bottlenecks.
2. Review an exported landscape: `manage_landscape(validate)` first; fix every
   error it lists, then export with `export_diagram(mermaid)`.
3. Find a component: `manage_catalog(search, query="redis")`, then read its
   ports with `manage_catalog(get, slug=..., verbose=true)` before wiring it.

## Gotchas

- Objects not placed on the simulated diagram are ignored by validation,
  export and simulation. Placement drives everything.
- Connections between objects on different diagrams are invisible to all tools.
- `run_simulation` needs Node.js on PATH; without it the tool returns a clear error.
- Catalog `kind` is derived from the component category (database, storage,
  traffic, ai-ml, otherwise system), matching the studio's behavior.
