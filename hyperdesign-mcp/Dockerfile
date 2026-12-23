# Generated Dockerfile for hyperdesign
# CONTRACT C-17, C-18: no embedded secrets; reads API keys from environment at runtime.
FROM python:3.12-slim

WORKDIR /app

COPY . .
RUN pip install --no-cache-dir -e .

EXPOSE 8000

ENV MCP_TRANSPORT=http

CMD ["python", "-m", "mcp_hyperdesign.server"]
