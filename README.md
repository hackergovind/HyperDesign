# HyperDesign

HyperDesign MCP server, generated with [mcp-anything](https://github.com/gabrielekarra/mcp-anything) from a hand-written domain brief and wired to the product's own TypeScript engine (simulation, validation and templates).

Tools: `manage_catalog` (283 components), `manage_landscape` (summarize/validate/get diagram), `export_diagram` (Mermaid/JSON), `run_simulation` (6 stress scenarios), `load_template` (initial/sample/production).

## Run

Requires Python 3.10+ and Node.js 18+ (the simulation engine runs the bundled TS bundle).

```
pip install -e hyperdesign-mcp
hyperdesign
```

Or add it to an MCP client (stdio):

```json
{ "mcpServers": { "hyperdesign": {
  "type": "stdio",
  "command": "python",
  "args": ["-m", "mcp_hyperdesign.server"] } } }
```

Verified with mcp-anything: grade A 100/100, eval 10/10.
