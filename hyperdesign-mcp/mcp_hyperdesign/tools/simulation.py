"""Stress simulation tools for HyperDesign."""
from typing import Annotated, Any, Literal

from pydantic import Field

from ._common import normalize_landscape, run_engine

SCENARIOS = Literal["normal", "users_1k", "flash_spike", "cache_failure", "db_crash", "ddos_flood"]


async def run_simulation(
    landscape: Annotated[dict[str, Any], Field(description="Landscape JSON object with diagrams, objects and connections arrays, as exported by HyperDesign studio.")],
    scenario: Annotated[SCENARIOS, Field(description="Traffic scenario: normal baseline, users_1k, flash_spike (10k), cache_failure, db_crash, or ddos_flood (25k).")] = "users_1k",
    total_users: Annotated[int, Field(description="Concurrent users to simulate, between 1 and 200000.", gt=0, le=200000)] = 1000,
    diagram_id: Annotated[str, Field(description="Diagram id to simulate. Empty means the first diagram in the landscape.")] = "",
    verbose: Annotated[bool, Field(description="Return the full simulation result including every node, edge, trace line and timeline point.")] = False,
) -> Any:
    """Run a stress simulation on a landscape diagram and report verdict, latencies, cost and bottlenecks."""
    landscape = normalize_landscape(landscape)
    result = run_engine(
        "simulate",
        {"landscape": landscape, "diagramId": diagram_id or None, "scenarioId": scenario, "totalUsers": total_users},
    )
    if verbose:
        return result
    nodes = sorted(
        (result.get("nodeResults") or {}).values(),
        key=lambda n: n.get("utilizationPct", 0),
        reverse=True,
    )
    return {
        "scenarioId": result.get("scenarioId"),
        "totalUsers": result.get("totalUsers"),
        "verdict": result.get("verdict"),
        "availabilityPct": result.get("availabilityPct"),
        "throughputRps": result.get("throughputRps"),
        "droppedRps": result.get("droppedRps"),
        "errorRatePct": result.get("errorRatePct"),
        "p50LatencyMs": result.get("p50LatencyMs"),
        "p95LatencyMs": result.get("p95LatencyMs"),
        "p99LatencyMs": result.get("p99LatencyMs"),
        "peakRps": result.get("peakRps"),
        "monthlyCostUsd": result.get("monthlyCostUsd"),
        "crashedCount": result.get("crashedCount"),
        "warningCount": result.get("warningCount"),
        "healthyCount": result.get("healthyCount"),
        "bottlenecks": [
            {
                "name": n.get("name"),
                "status": n.get("status"),
                "utilizationPct": n.get("utilizationPct"),
                "p95LatencyMs": n.get("p95LatencyMs"),
                "droppedRps": n.get("droppedRps"),
                "note": n.get("note"),
            }
            for n in nodes[:5]
        ],
        "findings": [
            {"severity": f.get("severity"), "title": f.get("title"), "targetObjectId": f.get("targetObjectId")}
            for f in (result.get("findings") or [])
        ],
    }
