#!/usr/bin/env node
import { VciyMCPBridge, attachStdioTransport } from "./index.js";
const bridge = new VciyMCPBridge({
    apiKey: process.env.VCIY_API_KEY ?? "",
    zcAgentKey: process.env.ZC_AGENT_KEY ?? process.env.VCIY_ZC_TOKEN ?? "",
    endpointUrl: process.env.VCIY_MCP_URL ?? "https://app.vciy.com/api/v1/mcp",
});
void attachStdioTransport(bridge, process.stdin, process.stdout);
