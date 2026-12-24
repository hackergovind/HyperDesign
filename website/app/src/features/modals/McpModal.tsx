import { Terminal } from 'lucide-react';
import { Modal } from '../../sushi/atoms/Modal';
import { CopyButton } from '../../sushi/molecules/CopyButton';
import { ModalHeader } from '../../sushi/molecules/ModalHeader';

const MCP_SNIPPET = `{
  "mcpServers": {
    "icepanel-local": {
      "command": "npx",
      "args": ["-y", "@icepanel/mcp-server", "--landscape", "blogwoman"]
    }
  }
}`;

export function McpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <Modal
      onClose={onClose}
      widthClass="w-full max-w-lg"
      panelClass="rounded-xl border border-rock-750 bg-rock-925 shadow-2xl p-5 space-y-3 text-xs"
    >
      <ModalHeader
        icon={<Terminal className="w-4 h-4 text-cyan-300" />}
        title="Connect AI (MCP)"
        onClose={onClose}
      />
      <p className="text-rock-400">
        Add this snippet to your MCP client configuration to let AI agents query your C4 model:
      </p>
      <pre className="p-3 rounded-lg bg-rock-950 border border-rock-800 text-[11px] font-mono text-cyan-200 overflow-x-auto">
        {MCP_SNIPPET}
      </pre>
      <div className="flex justify-end">
        <CopyButton
          text={MCP_SNIPPET}
          label="Copy JSON"
          className="px-3 py-1.5 rounded-lg bg-n8n-400 hover:bg-n8n-500 text-white font-semibold flex items-center gap-1.5"
        />
      </div>
    </Modal>
  );
}
