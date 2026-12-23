import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "hyperdesign-mcp" / "eval_cases.json"

LANDSCAPE = {
    "name": "Eval API",
    "diagrams": [{
        "id": "d1", "name": "Main", "level": 1, "domain": "Default",
        "placements": [
            {"objectId": "o1", "x": 0, "y": 0, "width": 144, "height": 132},
            {"objectId": "o2", "x": 300, "y": 0, "width": 144, "height": 132},
        ],
        "comments": [], "flows": [],
    }],
    "objects": [
        {"id": "o1", "name": "API Gateway", "kind": "api", "level": 2, "description": "", "status": "live", "tags": [], "technology": [], "links": [], "updatedAt": "Today"},
        {"id": "o2", "name": "Postgres", "kind": "database", "level": 2, "description": "", "status": "live", "tags": [], "technology": [], "links": [], "updatedAt": "Today"},
    ],
    "connections": [
        {"id": "c1", "sourceId": "o1", "targetId": "o2", "label": "Reads", "description": "", "technology": [], "direction": "one-way", "status": "live", "tags": []},
    ],
    "teams": [],
}

def case(cid, brief, tool, params, pattern="", error=None, kind="happy_path"):
    return {"id": cid, "brief_item_id": brief, "tool_name": tool, "input_params": params,
            "expected_output_pattern": pattern, "expected_error": error, "case_type": kind}

cases = [
    case("ec-001", "uc-01", "manage_catalog", {"operation": "search", "query": "redis"}, "total"),
    case("ec-002", "uc-01", "manage_catalog", {"operation": "get", "slug": "does-not-exist-xyz"}, "", "Unknown component slug", "edge_case"),
    case("ec-003", "uc-02", "manage_landscape", {"operation": "summarize", "landscape": LANDSCAPE}, "diagramCount"),
    case("ec-004", "uc-03", "manage_landscape", {"operation": "validate", "landscape": LANDSCAPE}, "valid"),
    case("ec-005", "uc-04", "export_diagram", {"output_format": "mermaid", "landscape": LANDSCAPE}, "flowchart"),
    case("ec-006", "uc-04", "export_diagram", {"output_format": "json", "landscape": {"diagrams": [], "objects": [], "connections": []}}, "", "no diagrams", "edge_case"),
    case("ec-007", "uc-05", "run_simulation", {"landscape": LANDSCAPE, "scenario": "users_1k", "total_users": 1000}, "verdict"),
    case("ec-008", "uc-06", "load_template", {"template": "sample"}, "landscape"),
    case("ec-009", "uc-06", "load_template", {"template": "production"}, "Production 10K Stack"),
    case("ec-010", "uc-02", "manage_landscape", {"operation": "get_diagram", "landscape": LANDSCAPE}, "API Gateway"),
]
OUT.write_text(json.dumps(cases, indent=2), encoding="utf-8")
print(f"wrote {len(cases)} cases")
