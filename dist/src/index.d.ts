import type { Readable, Writable } from "node:stream";
export interface VciyMCPConfig {
    apiKey?: string;
    zcAgentKey?: string;
    endpointUrl?: string;
    fetchImpl?: typeof fetch;
}
export declare class VciyMCPBridge {
    private readonly apiKey;
    private readonly zcAgentKey;
    private readonly endpointUrl;
    private readonly fetchImpl;
    constructor(cfg?: VciyMCPConfig);
    forward(rawLine: string): Promise<string | null>;
}
export declare function attachStdioTransport(bridge: VciyMCPBridge, input: Readable, output: Writable): Promise<void>;
