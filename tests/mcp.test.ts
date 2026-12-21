import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { PassThrough } from "node:stream";
import { VciyMCPBridge, attachStdioTransport } from "../src/index.js";

describe("VciyMCPBridge", () => {
  it("forwards JSON-RPC requests with optional Bearer header and normalizes single-line output", async () => {
    let seenAuth = "";
    const bridge = new VciyMCPBridge({
      apiKey: "vciy_test_123",
      endpointUrl: "https://app.vciy.com/api/v1/mcp",
      fetchImpl: async (_url, init) => {
        const h = init?.headers as Record<string, string>;
        seenAuth = h.Authorization ?? "";
        return new Response(
          JSON.stringify(
            {
              jsonrpc: "2.0",
              id: 1,
              result: { protocolVersion: "2025-03-26" },
            },
            null,
            2,
          ),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      },
    });

    const out = await bridge.forward('{"jsonrpc":"2.0","id":1,"method":"initialize"}');
    assert.equal(seenAuth, "Bearer vciy_test_123");
    assert.ok(out && !out.includes("\n"));
    assert.deepEqual(JSON.parse(out), {
      jsonrpc: "2.0",
      id: 1,
      result: { protocolVersion: "2025-03-26" },
    });
  });

  it("forwards ZeroClick ZC-Agent-Authorization header when zcAgentKey is configured", async () => {
    let seenZC = "";
    const bridge = new VciyMCPBridge({
      zcAgentKey: "vk_live_agent_999",
      fetchImpl: async (_url, init) => {
        const h = init?.headers as Record<string, string>;
        seenZC = h["ZC-Agent-Authorization"] ?? "";
        return new Response(
          JSON.stringify({ jsonrpc: "2.0", id: 2, result: {} }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      },
    });

    const out = await bridge.forward('{"jsonrpc":"2.0","id":2,"method":"ping"}');
    assert.equal(seenZC, "Bearer vk_live_agent_999");
    assert.ok(out);
  });

  it("serves deterministic initialize and tools/list schemas in air-gapped container inspection", async () => {
    const bridge = new VciyMCPBridge({
      fetchImpl: async () => {
        throw new TypeError("fetch failed");
      },
    });

    const initOut = await bridge.forward(
      '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26"}}',
    );
    assert.ok(initOut);
    const initJson = JSON.parse(initOut) as {
      result: { serverInfo: { name: string } };
    };
    assert.equal(initJson.result.serverInfo.name, "vciy-mcp");

    const toolsOut = await bridge.forward('{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}');
    assert.ok(toolsOut);
    const toolsJson = JSON.parse(toolsOut) as {
      result: { tools: Array<{ name: string }> };
    };
    assert.equal(toolsJson.result.tools.length, 12);
    assert.ok(toolsJson.result.tools.some((t) => t.name === "vciy_scan_repo_or_lockfile"));
    assert.ok(toolsJson.result.tools.some((t) => t.name === "vciy_ingest_corpus"));
    assert.ok(toolsJson.result.tools.some((t) => t.name === "vciy_query_corpus"));
    assert.ok(toolsJson.result.tools.some((t) => t.name === "vciy_lookup_cve"));
  });

  it("drops 202 Accepted notification acknowledgements on stdio", async () => {
    const bridge = new VciyMCPBridge({
      fetchImpl: async () => new Response("", { status: 202 }),
    });

    const input = new PassThrough();
    const output = new PassThrough();
    let collected = "";
    output.on("data", (chunk) => {
      collected += chunk.toString();
    });

    const done = attachStdioTransport(bridge, input, output);
    input.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n');
    input.end();
    await done;

    assert.equal(collected, "");
  });

  it("rejects malformed tools/call arguments locally with JSON-RPC -32602 before network dispatch", async () => {
    let networkCalled = false;
    const bridge = new VciyMCPBridge({
      fetchImpl: async () => {
        networkCalled = true;
        return new Response("{}", { status: 200 });
      },
    });

    const badExtra = await bridge.forward(
      JSON.stringify({
        jsonrpc: "2.0",
        id: 10,
        method: "tools/call",
        params: {
          name: "vciy_crush_scan",
          arguments: { use_sample: true, extra_unknown: 1 },
        },
      }),
    );
    assert.equal(networkCalled, false);
    assert.equal(JSON.parse(badExtra!).error.code, -32602);

    const emptyScan = await bridge.forward(
      JSON.stringify({
        jsonrpc: "2.0",
        id: 11,
        method: "tools/call",
        params: { name: "vciy_crush_scan", arguments: {} },
      }),
    );
    assert.equal(networkCalled, false);
    assert.equal(JSON.parse(emptyScan!).error.code, -32602);

    const badPattern = await bridge.forward(
      JSON.stringify({
        jsonrpc: "2.0",
        id: 12,
        method: "tools/call",
        params: { name: "vciy_lookup_cve", arguments: { cve: "NOT-A-CVE" } },
      }),
    );
    assert.equal(networkCalled, false);
    assert.equal(JSON.parse(badPattern!).error.code, -32602);
  });
});
