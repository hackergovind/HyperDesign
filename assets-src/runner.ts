// HyperDesign engine runner: stdin JSON {command, payload} -> stdout JSON {ok, result|error}
import { INITIAL_LANDSCAPE, OBJECT_KINDS, SAMPLE_LANDSCAPE_PATCH } from '../website/app/src/data/catalog';
import { EXTRA_SYSTEM_NODES } from '../website/app/src/data/extraSystemNodes';
import { validateDiagramGraph } from '../website/app/src/data/svgRegistry';
import { buildProductionTemplate, runArchitectureSimulation } from '../website/app/src/simulation/engine';

type AnyObj = Record<string, any>;

function pickDiagram(landscape: AnyObj, diagramId?: string) {
  const diagrams = landscape?.diagrams ?? [];
  return diagrams.find((d: AnyObj) => d.id === diagramId) ?? diagrams[0];
}

async function main() {
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) chunks.push(chunk as Buffer);
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  const { command, payload } = JSON.parse(raw || '{}');
  let result: unknown;
  switch (command) {
    case 'initial':
      result = INITIAL_LANDSCAPE;
      break;
    case 'sample_patch':
      result = SAMPLE_LANDSCAPE_PATCH;
      break;
    case 'kinds':
      result = OBJECT_KINDS;
      break;
    case 'extra_nodes':
      result = EXTRA_SYSTEM_NODES;
      break;
    case 'template':
      result = buildProductionTemplate();
      break;
    case 'simulate': {
      const landscape = payload.landscape;
      const diagram = pickDiagram(landscape, payload.diagramId);
      if (!diagram) throw new Error('Landscape has no diagrams');
      result = runArchitectureSimulation(
        diagram,
        landscape.objects ?? [],
        landscape.connections ?? [],
        payload.scenarioId ?? 'users_1k',
        Number(payload.totalUsers ?? 1000),
        payload.requestProfile,
      );
      break;
    }
    case 'validate': {
      const landscape = payload.landscape;
      const diagrams = payload.diagramId
        ? [pickDiagram(landscape, payload.diagramId)]
        : (landscape?.diagrams ?? []);
      result = diagrams.map((diagram: AnyObj) => {
        const v = validateDiagramGraph(diagram, landscape.objects ?? [], landscape.connections ?? []);
        return {
          diagramId: diagram.id,
          name: diagram.name,
          valid: v.valid,
          errors: v.errors,
          invalidEdgeIds: [...v.invalidEdgeIds],
          cycleObjectIds: [...v.cycleObjectIds],
        };
      });
      break;
    }
    default:
      throw new Error(`Unknown command: ${command}`);
  }
  process.stdout.write(JSON.stringify({ ok: true, result }));
}

main().catch((err) => {
  process.stdout.write(JSON.stringify({ ok: false, error: String(err?.message ?? err) }));
  process.exitCode = 1;
});
