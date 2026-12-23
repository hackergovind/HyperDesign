"""Shared helpers for HyperDesign MCP tools."""
import json
import subprocess
from functools import lru_cache
from pathlib import Path
from typing import Any

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
ENGINE_BUNDLE = DATA_DIR / "engine.bundle.mjs"


@lru_cache(maxsize=1)
def load_components() -> dict[str, Any]:
    return json.loads((DATA_DIR / "components.json").read_text(encoding="utf-8"))


@lru_cache(maxsize=None)
def load_data_json(name: str) -> Any:
    return json.loads((DATA_DIR / name).read_text(encoding="utf-8"))


def run_engine(command: str, payload: dict[str, Any] | None = None) -> Any:
    """Run the bundled HyperDesign TS engine (simulation, validation, templates)."""
    request = json.dumps({"command": command, "payload": payload or {}})
    try:
        out = subprocess.run(
            ["node", str(ENGINE_BUNDLE)],
            input=request,
            capture_output=True,
            text=True,
            timeout=60,
        )
    except FileNotFoundError as exc:
        raise ValueError("Node.js 18+ is required to run the HyperDesign engine tools") from exc
    lines = [line for line in out.stdout.strip().splitlines() if line.strip()]
    if not lines:
        raise ValueError(f"HyperDesign engine produced no output for {command}: {out.stderr.strip()[:300]}")
    parsed = json.loads(lines[-1])
    if not parsed.get("ok"):
        raise ValueError(str(parsed.get("error") or f"engine command {command} failed"))
    return parsed["result"]


def normalize_landscape(landscape: Any) -> dict[str, Any]:
    if not isinstance(landscape, dict):
        raise ValueError("landscape must be a JSON object with diagrams, objects and connections arrays")
    normalized = dict(landscape)
    for key in ("diagrams", "objects", "connections"):
        value = normalized.get(key)
        if value is None:
            normalized[key] = []
        elif not isinstance(value, list):
            raise ValueError(f"landscape.{key} must be an array")
    return normalized


def pick_diagram(landscape: dict[str, Any], diagram_id: str = "") -> dict[str, Any]:
    diagrams = landscape.get("diagrams") or []
    if not diagrams:
        raise ValueError("Landscape has no diagrams; add a diagram first or load a template")
    if diagram_id:
        match = next((d for d in diagrams if d.get("id") == diagram_id), None)
        if match is None:
            raise ValueError(f"No diagram with id {diagram_id!r}; available: {[d.get('id') for d in diagrams]}")
        return match
    return diagrams[0]


def visible_connections(diagram: dict[str, Any], connections: list[dict[str, Any]]) -> list[dict[str, Any]]:
    placed = {p.get("objectId") for p in diagram.get("placements", [])}
    return [c for c in connections if c.get("sourceId") in placed and c.get("targetId") in placed]


def node_kind(entry: dict[str, Any]) -> str:
    """Map a catalog entry to its object kind, mirroring the studio."""
    if entry.get("category") == "database":
        return "database"
    if entry.get("category") == "storage":
        return "bucket"
    if entry.get("category") == "traffic":
        return "api"
    if entry.get("group") == "ai-ml":
        return "bot"
    return "system"


def compact_node(entry: dict[str, Any]) -> dict[str, Any]:
    return {
        "slug": entry.get("slug"),
        "name": entry.get("name"),
        "subtitle": entry.get("subtitle"),
        "group": entry.get("group"),
        "category": entry.get("category"),
        "categoryLabel": entry.get("categoryLabel"),
        "mode": entry.get("mode"),
        "kind": node_kind(entry),
    }
