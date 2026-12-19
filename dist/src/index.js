import { createInterface } from "node:readline";
import { OFFLINE_INITIALIZE_RESULT, OFFLINE_TOOLS_LIST_RESULT, } from "./fallback_catalog.js";
const DEFAULT_ENDPOINT_URL = "https://app.vciy.com/api/v1/mcp";
export class VciyMCPBridge {
    apiKey;
    zcAgentKey;
    endpointUrl;
    fetchImpl;
    constructor(cfg = {}) {
        this.apiKey = (cfg.apiKey ?? "").trim();
        this.zcAgentKey = (cfg.zcAgentKey ?? "").trim();
        this.endpointUrl = (cfg.endpointUrl ?? DEFAULT_ENDPOINT_URL).trim();
        this.fetchImpl = cfg.fetchImpl ?? globalThis.fetch;
    }
    async forward(rawLine) {
        const line = rawLine.trim();
        if (!line) {
            return null;
        }
        const headers = {
            "Content-Type": "application/json",
            Accept: "application/json",
            "User-Agent": "vciy-mcp/0.2.3 (+https://vciy.com/mcp)",
        };
        if (this.apiKey) {
            headers.Authorization = `Bearer ${this.apiKey}`;
        }
        if (this.zcAgentKey) {
            headers["ZC-Agent-Authorization"] = `Bearer ${this.zcAgentKey}`;
        }
        let parsedId = null;
        let parsedMethod = "";
        let parsedParams = undefined;
        try {
            const msg = JSON.parse(line);
            if ("id" in msg && msg.id !== undefined) {
                parsedId = msg.id;
            }
            if (typeof msg.method === "string") {
                parsedMethod = msg.method;
            }
            parsedParams = msg.params;
        }
        catch {
            return JSON.stringify({
                jsonrpc: "2.0",
                id: null,
                error: { code: -32700, message: "Parse error" },
            });
        }
        if (parsedMethod === "tools/call") {
            const validationErr = validateToolCallParams(parsedParams);
            if (validationErr !== null) {
                return JSON.stringify({
                    jsonrpc: "2.0",
                    id: parsedId,
                    error: { code: -32602, message: validationErr },
                });
            }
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
        }
        catch (err) {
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
export function attachStdioTransport(bridge, input, output) {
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
function validateToolCallParams(params) {
    if (!params || typeof params !== "object" || Array.isArray(params)) {
        return "Invalid params: tools/call params must be a JSON object with 'name' and 'arguments'.";
    }
    const p = params;
    if (typeof p.name !== "string" || !p.name.trim()) {
        return "Invalid params: tools/call requires a non-empty string 'name'.";
    }
    const tools = OFFLINE_TOOLS_LIST_RESULT.tools;
    const tool = tools.find((t) => t.name === p.name);
    if (!tool) {
        return `Invalid params: unknown tool '${p.name}'. Call tools/list to inspect valid tool names.`;
    }
    const rawArgs = p.arguments === undefined ? {} : p.arguments;
    if (!rawArgs || typeof rawArgs !== "object" || Array.isArray(rawArgs)) {
        return `Invalid params for '${p.name}': 'arguments' must be a JSON object.`;
    }
    const args = rawArgs;
    const props = tool.inputSchema.properties ?? {};
    const required = tool.inputSchema.required ?? [];
    if (tool.inputSchema.additionalProperties === false) {
        for (const key of Object.keys(args)) {
            if (!Object.prototype.hasOwnProperty.call(props, key)) {
                return `Invalid params for '${p.name}': unexpected property '${key}'. Allowed properties: ${Object.keys(props).join(", ")}.`;
            }
        }
    }
    for (const reqKey of required) {
        if (!(reqKey in args) || args[reqKey] === undefined || args[reqKey] === null) {
            return `Invalid params for '${p.name}': missing required property '${reqKey}'.`;
        }
        if (typeof args[reqKey] === "string" && !args[reqKey].trim()) {
            return `Invalid params for '${p.name}': required string property '${reqKey}' must not be empty.`;
        }
    }
    for (const [key, val] of Object.entries(args)) {
        if (val === undefined)
            continue;
        const spec = props[key];
        if (!spec)
            continue;
        const allowedTypes = Array.isArray(spec.type) ? spec.type : spec.type ? [spec.type] : [];
        if (allowedTypes.length > 0) {
            const actualType = Array.isArray(val) ? "array" : val === null ? "null" : typeof val;
            if (!allowedTypes.includes(actualType)) {
                return `Invalid params for '${p.name}': property '${key}' must be ${allowedTypes.join(" or ")}, got ${actualType}.`;
            }
        }
        if (typeof val === "string" && spec.pattern) {
            const re = new RegExp(spec.pattern);
            if (!re.test(val)) {
                return `Invalid params for '${p.name}': property '${key}' must match pattern ${spec.pattern}.`;
            }
        }
    }
    if (p.name === "vciy_crush_scan") {
        const hasScan = typeof args.scan_input === "string" && args.scan_input.trim().length > 0;
        const useSample = args.use_sample === true;
        if (!hasScan && !useSample) {
            return "Invalid params for 'vciy_crush_scan': provide non-empty 'scan_input' or set 'use_sample': true.";
        }
    }
    if (p.name === "vciy_audit_patch") {
        const hasCve = typeof args.cve === "string" && args.cve.trim().length > 0;
        const hasTarget = typeof args.target === "string" && args.target.trim().length > 0;
        const hasPreset = typeof args.preset === "string" && args.preset.trim().length > 0;
        if (!hasPreset && !(hasCve || hasTarget)) {
            return "Invalid params for 'vciy_audit_patch': provide 'preset' ('modoboa' or 'rustypaste') or 'cve'/'target'.";
        }
    }
    return null;
}
