# @vciy/mcp

[![mcptry](https://mcptry.com/badge/ai.voxell/vciy.svg)](https://mcptry.com/servers/ai.voxell/vciy)

Model Context Protocol (MCP) server for **[vciy](https://vciy.com/mcp)**: deterministic multi-authority CVE facts, version range checks, CycloneDX/OpenVEX/CSAF KEV-conflict auditing, and immutable Vulnerability Decision Records (VDRs).

Works immediately with **no API key** for initial CVE, version, and VEX triage (20 calls/hour per network). Add a free `VCIY_API_KEY` from [app.vciy.com/app/api-keys](https://app.vciy.com/app/api-keys) for 100 calls/hour and up to 100 decision records, or upgrade to **Practitioner ($20/month)** at [vciy.com/pricing](https://vciy.com/pricing) for 1,000 calls/hour, unlimited decision records, and batch VEX minting.

## Quick Start (Streamable HTTP, Zero Install)

Most modern MCP clients connect directly to `https://app.vciy.com/api/v1/mcp` without installing a local package:

```bash
# Claude Code (instant anonymous triage)
claude mcp add --transport http vciy https://app.vciy.com/api/v1/mcp

# Claude Code (with API key)
claude mcp add --transport http vciy https://app.vciy.com/api/v1/mcp \
  --header "Authorization: Bearer $VCIY_API_KEY"
```

### Cursor / Windsurf / Antigravity (`mcp.json`)

```json
{
  "mcpServers": {
    "vciy": {
      "url": "https://app.vciy.com/api/v1/mcp"
    }
  }
}
```

## Stdio Bridge (`npx @vciy/mcp`)

For stdio-only MCP clients (Node.js 20+):

```json
{
  "mcpServers": {
    "vciy": {
      "command": "npx",
      "args": ["-y", "@vciy/mcp"],
      "env": {
        "VCIY_API_KEY": "optional-key-from-app.vciy.com"
      }
    }
  }
}
```

## Tools Provided

| Tool | Auth | What it does |
|---|---|---|
| `vciy_lookup_cve` | Optional | Multi-authority CVSS (CNA vs NVD vs secondary), CWE, CISA KEV status & due date, FIRST EPSS score & percentile, public PoC count, affected ranges, fixed version, and source receipt URLs. |
| `vciy_check_version` | Optional | Exact product version range check against held CVE ranges (`affected`, `not-affected`, or `unknown`). Never emits a false green clear on ambiguous data. |
| `vciy_audit_vex` | Optional | Read-only audit of CycloneDX VEX (1.4-1.6), OpenVEX v0.2.0, and OASIS CSAF 2.0 JSON against live CISA KEV and NVD receipts. |
| `vciy_mint_record` | `VCIY_API_KEY` | Freezes a single dated Vulnerability Decision Record in the vciy vault with today's NVD, KEV, and EPSS evidence pinned beside your rationale. |
| `vciy_mint_vex_batch` | Practitioner (`$20/mo`) | Audits and batch-mints up to 50 CVEs from a VEX document in one idempotent call. Returns a free audit preview plus Guest Stripe Checkout link on Community. |
| `vciy_stage_deep_code_check` | Any (`$49.99` / run) | Stages a one-time automated reachability and weakness-pattern verification run against your repo URL, commit, or call stack via Stripe Checkout. |

## Links

- Documentation & Setup: [https://vciy.com/mcp](https://vciy.com/mcp)
- VEX Audit & CI Gate: [https://vciy.com/vex](https://vciy.com/vex)
- Vulnerability Decision Records: [https://vciy.com/vdr](https://vciy.com/vdr)
- Disclosure & CNA Policy: [https://vciy.com/cna](https://vciy.com/cna)
