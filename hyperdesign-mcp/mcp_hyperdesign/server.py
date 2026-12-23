"""HyperDesign MCP server: system design landscapes, catalog and stress simulation."""
import os

from fastmcp import FastMCP

from .telemetry import record_call  # noqa: F401
from .tools.catalog import manage_catalog
from .tools.export import export_diagram
from .tools.landscape import manage_landscape
from .tools.simulation import run_simulation
from .tools.templates import load_template

try:
    from fastmcp.tools.tool import ToolAnnotations

    _READ_ONLY = ToolAnnotations(readOnlyHint=True, destructiveHint=False, openWorldHint=False)
except Exception:  # pragma: no cover - older FastMCP without annotations
    _READ_ONLY = None

mcp = FastMCP("hyperdesign")
mcp.description = """HyperDesign (SystemDesignSimulation Studio) is a node-based system design canvas. A landscape holds diagrams, model objects (services, databases, queues, caches, external actors), typed connections, flows and teams. The product ships a catalog of reusable components, validates diagram graphs, exports diagrams to JSON, Mermaid and SVG, and runs stress simulations that estimate latency, throughput and bottlenecks for a chosen scenario and user count. Tools operate on landscape JSON in memory; no network backend is involved.
"""


def _register(name: str, fn) -> None:
    if _READ_ONLY is not None:
        try:
            mcp.tool(name=name, annotations=_READ_ONLY)(fn)
            return
        except TypeError:
            pass
    mcp.tool(name=name)(fn)


_register("manage_catalog", manage_catalog)
_register("manage_landscape", manage_landscape)
_register("export_diagram", export_diagram)
_register("run_simulation", run_simulation)
_register("load_template", load_template)


def main() -> None:
    transport = os.environ.get("MCP_TRANSPORT", "stdio")
    if transport == "http":
        mcp.run(transport="http", host="0.0.0.0", port=8000)
    else:
        mcp.run()


if __name__ == "__main__":
    main()
