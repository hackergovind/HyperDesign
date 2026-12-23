"""Landscape template tools for HyperDesign."""
import copy
from typing import Annotated, Any, Literal

from pydantic import Field

from ._common import load_data_json, run_engine


async def load_template(
    template: Annotated[
        Literal["initial", "sample", "production"],
        Field(description="Which landscape to load: initial blank canvas, sample Blogwoman architecture, or the production 10k stack template."),
    ],
    verbose: Annotated[bool, Field(description="Include extra summary fields (diagram, object and connection counts) alongside the landscape.")] = False,
) -> Any:
    """Load a HyperDesign landscape template (initial, sample or production) as landscape JSON."""
    landscape = copy.deepcopy(load_data_json("sample_landscape.json"))
    if template == "sample":
        landscape.update(copy.deepcopy(load_data_json("sample_patch.json")))
    elif template == "production":
        tpl = run_engine("template")
        landscape["objects"] = [o for o in landscape.get("objects", []) if not str(o.get("id", "")).startswith("prod-")] + tpl["objects"]
        landscape["connections"] = [c for c in landscape.get("connections", []) if not str(c.get("id", "")).startswith("pc-")] + tpl["connections"]
        diagrams = copy.deepcopy(landscape.get("diagrams", []))
        if diagrams:
            diagrams[0] = {**diagrams[0], "name": "Production 10K Stack", "placements": tpl["placements"]}
        landscape["diagrams"] = diagrams
    result: dict[str, Any] = {"template": template, "landscape": landscape}
    if verbose:
        result["summary"] = {
            "diagrams": len(landscape.get("diagrams", [])),
            "objects": len(landscape.get("objects", [])),
            "connections": len(landscape.get("connections", [])),
        }
    return result
