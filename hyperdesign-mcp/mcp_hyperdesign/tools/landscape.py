"""Landscape inspection and validation tools for HyperDesign."""
from typing import Annotated, Any, Literal

from pydantic import Field

from ._common import normalize_landscape, pick_diagram, run_engine, visible_connections

VERBOSE_DESC = "Return full records instead of a compact summary."


async def manage_landscape(
    operation: Annotated[
        Literal["summarize", "validate", "get_diagram"],
        Field(description="What to do: summarize counts everything, validate runs graph checks, get_diagram returns one diagram with its placed objects."),
    ],
    landscape: Annotated[dict[str, Any], Field(description="Landscape JSON object with diagrams, objects and connections arrays, as exported by HyperDesign studio.")],
    diagram_id: Annotated[str, Field(description="Diagram id to inspect or validate. Empty means the first diagram, or all diagrams for validate.")] = "",
    verbose: Annotated[bool, Field(description=VERBOSE_DESC)] = False,
) -> Any:
    """Summarize a landscape, validate its diagram graphs, or fetch one diagram with its placed objects."""
    landscape = normalize_landscape(landscape)
    objects = {o.get("id"): o for o in landscape["objects"] if isinstance(o, dict)}
    if operation == "validate":
        return {"diagrams": run_engine("validate", {"landscape": landscape, "diagramId": diagram_id or None})}
    if operation == "get_diagram":
        diagram = pick_diagram(landscape, diagram_id)
        placed_ids = [p.get("objectId") for p in diagram.get("placements", [])]
        placed = [objects[i] for i in placed_ids if i in objects]
        if not verbose:
            placed = [
                {k: o.get(k) for k in ("id", "name", "kind", "level", "status", "svgSlug", "technology")}
                for o in placed
            ]
        return {
            "diagram": diagram,
            "objects": placed,
            "connections": visible_connections(diagram, landscape["connections"]),
        }
    diagrams = []
    flow_total = 0
    for diagram in landscape["diagrams"]:
        flows = diagram.get("flows", []) if isinstance(diagram, dict) else []
        flow_total += len(flows)
        placed_ids = [p.get("objectId") for p in diagram.get("placements", [])]
        diagrams.append({
            "id": diagram.get("id"),
            "name": diagram.get("name"),
            "level": diagram.get("level"),
            "placedObjects": len(placed_ids),
            "objectNames": [objects[i].get("name") for i in placed_ids if i in objects],
            "visibleConnections": len(visible_connections(diagram, landscape["connections"])),
            "flows": len(flows),
        })
    return {
        "diagramCount": len(landscape["diagrams"]),
        "objectCount": len(landscape["objects"]),
        "connectionCount": len(landscape["connections"]),
        "flowCount": flow_total,
        "teamCount": len(landscape.get("teams", []) or []),
        "diagrams": diagrams,
    }
