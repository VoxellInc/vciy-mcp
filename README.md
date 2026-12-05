# @vciy/mcp

[![VoxellInc/vciy-mcp MCP server](https://glama.ai/mcp/servers/VoxellInc/vciy-mcp/badges/score.svg)](https://glama.ai/mcp/servers/VoxellInc/vciy-mcp)
[![vciy MCP connector](https://glama.ai/mcp/connectors/ai.voxell/vciy/badges/score.svg)](https://glama.ai/mcp/connectors/ai.voxell/vciy)
[![mcptry](https://mcptry.com/badge/ai.voxell/vciy)](https://mcptry.com/servers/ai.voxell/vciy)
[![vciy VEX audit](https://app.vciy.com/api/v1/badge/vex?status=pass)](https://vciy.com/vex)
[![vciy CISA KEV](https://app.vciy.com/api/v1/badge/kev)](https://vciy.com/scoreboard)

Model Context Protocol (MCP) server for **[vciy](https://vciy.com/mcp)** and **[Vesper Sovereign AI](https://vciy.com/vesper)**: crush Trivy, Grype, Snyk, and SARIF scanner dumps against 410,000+ dated multi-authority CVE receipts, audit upstream GitHub fix commits for unpatched sibling handlers, check exact product versions, gate CycloneDX/OpenVEX/CSAF against active CISA KEV items, and mint immutable Vulnerability Decision Records (VDRs).

Works immediately with **no API key** for initial scanner crushing (5 runs/hour), patch audits (2 live audits/hour), and CVE/version/VEX lookups (20 calls/hour per network). Add a free `VCIY_API_KEY` from [app.vciy.com/app/api-keys](https://app.vciy.com/app/api-keys) for 100 calls/hour and up to 5 decision records, or upgrade to **Practitioner ($20/month · $200/year)** at [vciy.com/pricing](https://vciy.com/pricing) for fail-closed `.trivyignore.yaml` and OpenVEX exports, included automated code and patch verification with zero per-run fee, 1,000 MCP calls/hour, and batch VEX minting.

## Quick Start (Streamable HTTP, Zero Install)

Modern MCP clients connect directly to `https://app.vciy.com/api/v1/mcp` without installing a local package:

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

## 9 Tools Provided

| Tool | Auth | What it does |
|---|---|---|
| `vciy_crush_scan` | Optional | Crush raw Trivy, Grype, Snyk, SARIF 2.1.0, CycloneDX, OpenVEX, or CSV scanner dumps (up to 2 MiB). Isolates active CISA KEV obligations from NVD-inflated noise, clears versions outside held ranges, and returns a 24h `claim_url` to unlock fail-closed `.trivyignore.yaml` and OpenVEX exports. |
| `vciy_audit_patch` | Optional | Fetch an upstream GitHub commit/PR `.patch`, public repository lockfile, or unified diff and verify patch completeness and sibling-handler exposure against held CVE receipts. |
| `vciy_claim_status` | Optional | Poll a staged `claim_id` returned by `vciy_crush_scan` or `vciy_audit_patch` to pull unlocked `.trivyignore.yaml` and OpenVEX artifacts automatically after browser unlock. |
| `vciy_lookup_cve` | Optional | Multi-authority CVSS (CNA vs NVD vs secondary), CWE, CISA KEV status & due date, FIRST EPSS score & percentile, public PoC count, affected ranges, fixed version, and dated source receipt URLs (`https://vciy.com/cve/CVE-...`). |
| `vciy_check_version` | Optional | Exact product version range check against held CVE ranges (`affected`, `not-affected`, or `unknown`). Unknown beats a false clear on ambiguous data. |
| `vciy_audit_vex` | Optional | Read-only audit of CycloneDX VEX (1.4-1.6), OpenVEX v0.2.0, and OASIS CSAF 2.0 JSON against live CISA KEV and NVD receipts. |
| `vciy_mint_record` | `VCIY_API_KEY` | Freezes a single dated Vulnerability Decision Record in the vciy vault with today's NVD, KEV, and EPSS evidence pinned beside your rationale. |
| `vciy_mint_vex_batch` | Practitioner (`$20/mo`) | Audits and batch-mints up to 50 CVEs from a VEX document in one idempotent call. Returns a free audit preview plus Guest Stripe Checkout link on Community. |
| `vciy_stage_deep_code_check` | Practitioner (`$20/mo`) | Runs automated Vesper Sovereign AI upstream fix-commit, sibling-handler, manifest, and static sink verification with zero per-run fee on Practitioner and above. |

## Links

- Vesper Sovereign AI Workbench: [https://vciy.com/vesper](https://vciy.com/vesper)
- MCP Documentation & Setup: [https://vciy.com/mcp](https://vciy.com/mcp)
- MCP Registry Manifest: [https://app.vciy.com/.well-known/mcp/server.json](https://app.vciy.com/.well-known/mcp/server.json)
- GitHub Action (`VoxellInc/vciy-action@v1`): [https://github.com/VoxellInc/vciy-action](https://github.com/VoxellInc/vciy-action)
- Weekly Multi-Authority CVE Disagreements: [https://vciy.com/disagreements](https://vciy.com/disagreements)
- Multi-Authority CVE & NVD Lag Scoreboard (CC-BY-4.0): [https://vciy.com/scoreboard](https://vciy.com/scoreboard)
- VEX Audit & CI Gate: [https://vciy.com/vex](https://vciy.com/vex)
- Vulnerability Decision Records: [https://vciy.com/vdr](https://vciy.com/vdr)
- Upstream Vulnerability Advisories: [https://vciy.com/advisories](https://vciy.com/advisories)
- Disclosure & CNA Policy: [https://vciy.com/cna](https://vciy.com/cna)

## Live Receipt Badges & Reference Surfaces

Embed a live CISA KEV or per-CVE multi-authority badge in any repository `README.md` or `SECURITY.md`:

```markdown
[![vciy CISA KEV](https://app.vciy.com/api/v1/badge/kev)](https://vciy.com/kev)
[![vciy VEX audit](https://app.vciy.com/api/v1/badge/vex?status=pass)](https://vciy.com/vex)
```

- [Live CISA KEV Catalog & Due Dates](https://vciy.com/kev)
- [CISA BOD 26-04 Compliance Tracker](https://vciy.com/compliance/bod-26-04)
- [Vulnerability Decision Records (VDR)](https://vciy.com/vdr)
- [vciy Security Advisories](https://vciy.com/advisories) & [Practitioner Field Notes](https://vciy.com/articles)
