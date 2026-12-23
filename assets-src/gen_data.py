import json, subprocess, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
PKG = ROOT / "hyperdesign-mcp" / "mcp_hyperdesign"
BUNDLE = PKG / "data" / "engine.bundle.mjs"
MANIFEST = ROOT.parent / "SystemDesignSimulation-hallmark" / "app" / "public" / "svgs" / "manifest.json"
DATA = PKG / "data"
DATA.mkdir(parents=True, exist_ok=True)

def run(command, payload=None):
    req = json.dumps({"command": command, "payload": payload or {}})
    out = subprocess.run(["node", str(BUNDLE)], input=req, capture_output=True, text=True, timeout=120)
    if out.returncode != 0:
        raise RuntimeError(f"{command} failed: {out.stdout} {out.stderr}")
    return json.loads(out.stdout.strip().splitlines()[-1])["result"]

manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
nodes = list(manifest.get("nodes", []))
seen = {n.get("slug") for n in nodes}
for n in run("extra_nodes"):
    if n.get("slug") not in seen:
        nodes.append(n)
        seen.add(n.get("slug"))

components = {
    "version": manifest.get("version"),
    "total": len(nodes),
    "counts": manifest.get("counts", {}),
    "kinds": run("kinds"),
    "nodes": nodes,
}
(DATA / "components.json").write_text(json.dumps(components, ensure_ascii=False), encoding="utf-8")

initial = run("initial")
(DATA / "sample_landscape.json").write_text(json.dumps(initial, ensure_ascii=False), encoding="utf-8")
patch = run("sample_patch")
(DATA / "sample_patch.json").write_text(json.dumps(patch, ensure_ascii=False), encoding="utf-8")

print(f"components: {len(nodes)} kinds: {len(components['kinds'])}")
print(f"initial diagrams: {len(initial.get('diagrams', []))} objects: {len(initial.get('objects', []))}")
print(f"patch keys: {list(patch.keys())}")
print(f"first node keys: {sorted(nodes[0].keys()) if nodes else []}")
