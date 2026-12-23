"""Diagram export tools for HyperDesign."""
import re
from typing import Annotated, Any, Literal

from pydantic import Field

from ._common import normalize_landscape, pick_diagram, visible_connections


async def export_diagram(
    output_format: Annotated[
        Literal["mermaid", "json"],
        Field(description="Export format: mermaid flowchart text, or json with the diagram and its placed objects."),
    ],
    landscape: Annotated[dict[str, Any], Field(description="Landscape JSON object with diagrams, objects and connections arrays, as exported by HyperDesign studio.")],
    diagram_id: Annotated[str, Field(description="Diagram id to export. Empty means the first diagram in the landscape.")] = "",
    verbose: Annotated[bool, Field(description="Return full object records in json format instead of a compact subset.")] = False,
) -> Any:
    """Export one diagram from a landscape as Mermaid flowchart text or as JSON."""
    landscape = normalize_landscape(landscape)
    diagram = pick_diagram(landscape, diagram_id)
    objects = {o.get("id"): o for o in landscape["objects"] if isinstance(o, dict)}
    placed_ids = [p.get("objectId") for p in diagram.get("placements", []) if p.get("objectId") in objects]
    connections = visible_connections(diagram, landscape["connections"])
    if output_format == "json":
        placed = [objects[i] for i in placed_ids]
        if not verbose:
            placed = [{k: o.get(k) for k in ("id", "name", "kind", "level", "status", "svgSlug")} for o in placed]
        return {"diagram": diagram, "objects": placed, "connections": connections}
    aliases = {}
    lines = ["flowchart LR"]
    for idx, oid in enumerate(placed_ids, start=1):
        alias = f"n{idx}"
        aliases[oid] = alias
        label = str(objects[oid].get("name") or oid).replace('"', "'")
        lines.append(f'    {alias}["{label}"]')
    for conn in connections:
        src, tgt = aliases.get(conn.get("sourceId")), aliases.get(conn.get("targetId"))
        if not src or not tgt:
            continue
        label = str(conn.get("label") or "").replace('"', "'").replace("|", "/")
        lines.append(f"    {src} -->|{label}| {tgt}" if label else f"    {src} --> {tgt}")
    return {"format": "mermaid", "diagramId": diagram.get("id"), "diagramName": diagram.get("name"), "mermaid": "\n".join(lines) + "\n"}
