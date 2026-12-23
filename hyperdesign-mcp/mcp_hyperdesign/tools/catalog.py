"""Catalog tools for HyperDesign."""
from typing import Annotated, Any, Literal

from pydantic import Field

from ._common import compact_node, load_components


async def manage_catalog(
    operation: Annotated[
        Literal["list_kinds", "search", "get"],
        Field(description="What to do: list_kinds returns the object kinds, search finds components, get fetches one component by slug."),
    ],
    query: Annotated[str, Field(description="Keyword matched against component name, subtitle, slug, group and category. Used by search.")] = "",
    kind: Annotated[str, Field(description="Optional object-kind filter for search: person, external, system, frontend, backend, api, database, bucket, bot or group.")] = "",
    group: Annotated[str, Field(description="Optional catalog group filter for search, for example ai-ml, data or traffic.")] = "",
    slug: Annotated[str, Field(description="Exact component slug to fetch when operation is get.")] = "",
    verbose: Annotated[bool, Field(description="Return full component entries (including ports and viewBox) instead of a compact summary.")] = False,
) -> Any:
    """Search the HyperDesign component catalog, list object kinds, or fetch one component."""
    data = load_components()
    if operation == "list_kinds":
        return {"kinds": data.get("kinds", [])}
    nodes = data.get("nodes", [])
    if operation == "get":
        match = next((n for n in nodes if n.get("slug") == slug), None)
        if match is None:
            raise ValueError(f"Unknown component slug {slug!r}; use operation search first")
        return match if verbose else compact_node(match)
    needle = query.strip().lower()
    results = []
    for entry in nodes:
        if kind and compact_node(entry)["kind"] != kind:
            continue
        if group and entry.get("group") != group:
            continue
        if needle:
            haystack = " ".join(str(entry.get(k, "")) for k in ("slug", "name", "subtitle", "group", "category", "categoryLabel")).lower()
            if needle not in haystack:
                continue
        results.append(entry if verbose else compact_node(entry))
    limit = len(results) if verbose else 25
    return {"total": len(results), "returned": min(limit, len(results)), "components": results[:limit]}
