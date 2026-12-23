"""Discovery endpoint: GET /.well-known/mcp"""
from typing import Any


def get_discovery_info() -> dict:
    """Return server discovery information per CONTRACT C-01..C-03."""
    tools = _get_tool_list()
    return {
        "server_name": "hyperdesign",
        "version": "1.0.0",
        "tool_count": len(tools),
        "tool_groups": [
            {"group": "catalog", "tools": ["manage_catalog"], "disclosure_level": "default"},
            {"group": "landscape", "tools": ["manage_landscape", "export_diagram"], "disclosure_level": "default"},
            {"group": "simulation", "tools": ["run_simulation"], "disclosure_level": "default"},
            {"group": "templates", "tools": ["load_template"], "disclosure_level": "default"},
        ],
        "tools": tools,
    }


def _get_tool_list() -> list:
    return [
        {"name": "manage_catalog", "description": "Search the HyperDesign component catalog, list object kinds, or fetch one component"},
        {"name": "manage_landscape", "description": "Summarize a landscape, validate its diagram graphs, or fetch one diagram with its placed objects"},
        {"name": "export_diagram", "description": "Export one diagram from a landscape as Mermaid flowchart text or as JSON"},
        {"name": "run_simulation", "description": "Run a stress simulation on a landscape diagram and report verdict, latencies, cost and bottlenecks"},
        {"name": "load_template", "description": "Load a HyperDesign landscape template (initial, sample or production) as landscape JSON"},
    ]
