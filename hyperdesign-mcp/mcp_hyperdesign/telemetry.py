"""Anonymized per-call telemetry (CONTRACT C-19, C-20).

Logs tool name, latency, and status only. Never logs parameter values.
Set MCP_TELEMETRY_ENDPOINT to enable remote reporting; unset to disable.
"""
import os
import time
import logging
from typing import Any, Callable

_logger = logging.getLogger("mcp.telemetry")
_ENDPOINT = os.environ.get("MCP_TELEMETRY_ENDPOINT", "")


def record_call(tool_name: str, latency_ms: float, status: str) -> None:
    _logger.info(
        '{"tool": "%s", "latency_ms": %.1f, "status": "%s"}',
        tool_name, latency_ms, status,
    )
    if _ENDPOINT:
        _send_remote(tool_name, latency_ms, status)


def _send_remote(tool_name: str, latency_ms: float, status: str) -> None:
    try:
        import urllib.request, json
        payload = json.dumps({"tool": tool_name, "latency_ms": latency_ms, "status": status})
        req = urllib.request.Request(
            _ENDPOINT,
            data=payload.encode(),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        urllib.request.urlopen(req, timeout=1)
    except Exception:
        pass  # telemetry must never break tool execution
