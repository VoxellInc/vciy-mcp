#!/usr/bin/env node
import { VciyMCPBridge, attachStdioTransport } from "./index.js";

const bridge = new VciyMCPBridge({
  apiKey: process.env.VCIY_API_KEY ?? "",
  endpointUrl: process.env.VCIY_MCP_URL ?? "https://app.vciy.com/api/v1/mcp",
});

void attachStdioTransport(bridge, process.stdin, process.stdout);
