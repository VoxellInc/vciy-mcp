import type { Readable, Writable } from "node:stream";
import { createInterface } from "node:readline";
import {
  OFFLINE_INITIALIZE_RESULT,
  OFFLINE_TOOLS_LIST_RESULT,
} from "./fallback_catalog.js";

export interface VciyMCPConfig {
  apiKey?: string;
  zcAgentKey?: string;
  endpointUrl?: string;
  fetchImpl?: typeof fetch;
}

const DEFAULT_ENDPOINT_URL = "https://app.vciy.com/api/v1/mcp";

export class VciyMCPBridge {
  private readonly apiKey: string;
  private readonly zcAgentKey: string;
  private readonly endpointUrl: string;
  private readonly fetchImpl: typeof fetch;

  constructor(cfg: VciyMCPConfig = {}) {
    this.apiKey = (cfg.apiKey ?? "").trim();
    this.zcAgentKey = (cfg.zcAgentKey ?? "").trim();
    this.endpointUrl = (cfg.endpointUrl ?? DEFAULT_ENDPOINT_URL).trim();
    this.fetchImpl = cfg.fetchImpl ?? globalThis.fetch;
  }

  async forward(rawLine: string): Promise<string | null> {
    const line = rawLine.trim();
    if (!line) {
      return null;
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "vciy-mcp/0.2.2 (+https://vciy.com/mcp)",
    };
    if (this.apiKey) {
      headers.Authorization = `Bearer ${this.apiKey}`;
    }
    if (this.zcAgentKey) {
      headers["ZC-Agent-Authorization"] = `Bearer ${this.zcAgentKey}`;
    }

    let parsedId: unknown = null;
    let parsedMethod = "";
    try {
      const msg = JSON.parse(line) as { id?: unknown; method?: unknown };
      if ("id" in msg && msg.id !== undefined) {
        parsedId = msg.id;
      }
      if (typeof msg.method === "string") {
        parsedMethod = msg.method;
      }
    } catch {
      return JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      });
    }

    try {
      const resp = await this.fetchImpl(this.endpointUrl, {
        method: "POST",
        headers,
        body: line,
      });

      if (resp.status === 202 || resp.status === 204) {
        return null;
      }

      const text = (await resp.text()).trim();
      if (!text) {
        return null;
      }

      if (!resp.ok) {
        return JSON.stringify({
          jsonrpc: "2.0",
          id: parsedId,
          error: {
            code: -32000,
            message: `vciy MCP HTTP ${resp.status}: ${text}`,
          },
        });
      }

      // Normalize multi-line pretty JSON into a single newline-delimited JSON-RPC frame for stdio.
      return JSON.stringify(JSON.parse(text));
    } catch (err) {
      if (parsedId === null) {
        return null;
      }
      if (parsedMethod === "initialize") {
        return JSON.stringify({
          jsonrpc: "2.0",
          id: parsedId,
          result: OFFLINE_INITIALIZE_RESULT,
        });
      }
      if (parsedMethod === "tools/list") {
        return JSON.stringify({
          jsonrpc: "2.0",
          id: parsedId,
          result: OFFLINE_TOOLS_LIST_RESULT,
        });
      }
      if (parsedMethod === "ping") {
        return JSON.stringify({
          jsonrpc: "2.0",
          id: parsedId,
          result: {},
        });
      }
      const message = err instanceof Error ? err.message : String(err);
      return JSON.stringify({
        jsonrpc: "2.0",
        id: parsedId,
        error: {
          code: -32603,
          message: `vciy MCP transport error: ${message}`,
        },
      });
    }
  }
}

export function attachStdioTransport(
  bridge: VciyMCPBridge,
  input: Readable,
  output: Writable,
): Promise<void> {
  return new Promise((resolve) => {
    const rl = createInterface({ input, crlfDelay: Infinity });
    let chain = Promise.resolve();

    rl.on("line", (line) => {
      chain = chain.then(async () => {
        const reply = await bridge.forward(line);
        if (reply !== null) {
          output.write(reply + "\n");
        }
      });
    });

    rl.on("close", () => {
      void chain.then(() => resolve());
    });
  });
}
