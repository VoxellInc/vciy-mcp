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
});
