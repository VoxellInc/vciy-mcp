FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json tsconfig.json ./
COPY src ./src
COPY tests ./tests
RUN npm ci && npm run build

FROM node:22-alpine
LABEL org.opencontainers.image.title="vciy-mcp" \
      org.opencontainers.image.description="Model Context Protocol (MCP) server for vciy and Vesper Sovereign AI: CVE patch audits, version checks, KEV VEX gates, and VDRs (https://vciy.com/mcp)" \
      org.opencontainers.image.url="https://vciy.com/mcp" \
      org.opencontainers.image.documentation="https://vciy.com/api" \
      org.opencontainers.image.source="https://github.com/VoxellInc/vciy-mcp" \
      org.opencontainers.image.version="0.2.3" \
      org.opencontainers.image.licenses="MIT"
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/dist ./dist
COPY README.md LICENSE glama.json server.json ./
USER node
ENTRYPOINT ["node", "/app/dist/src/cli.js"]
