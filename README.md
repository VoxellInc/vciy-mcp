# @vciy/mcp

[![VoxellInc/vciy-mcp MCP server](https://glama.ai/mcp/servers/VoxellInc/vciy-mcp/badges/score.svg)](https://glama.ai/mcp/servers/VoxellInc/vciy-mcp)
[![vciy MCP connector](https://glama.ai/mcp/connectors/ai.voxell/vciy/badges/score.svg)](https://glama.ai/mcp/connectors/ai.voxell/vciy)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-ai.voxell%2Fvciy-0d6b4a)](https://registry.modelcontextprotocol.io)
[![vciy VEX audit](https://app.vciy.com/api/v1/badge/vex?status=pass)](https://vciy.com/vex)
[![vciy CISA KEV](https://app.vciy.com/api/v1/badge/kev)](https://vciy.com/scoreboard)

Model Context Protocol (MCP) server (`v0.2.0`, registry ID `ai.voxell/vciy`) for **[vciy](https://vciy.com/mcp)** and **[Vesper Sovereign AI](https://vciy.com/vesper)**: crush Trivy, Grype, Snyk, and SARIF scanner dumps against 410,000+ dated multi-authority CVE receipts, audit upstream GitHub fix commits for unpatched sibling handlers, check exact product versions, gate CycloneDX/OpenVEX/CSAF against active [CISA KEV](https://vciy.com/kev) items, and mint immutable [Vulnerability Decision Records (VDRs)](https://vciy.com/vdr).

Works immediately with **no API key** for initial scanner crushing (5 runs/hour), patch audits (2 live audits/hour), and CVE/version/VEX lookups (20 calls/hour per network). Add a free `VCIY_API_KEY` from [app.vciy.com/app/api-keys](https://app.vciy.com/app/api-keys), self-provision autonomously via [agents.vciy.com](https://agents.vciy.com/manifest.json), or upgrade to **Practitioner ($20/month or $200/year)** at [vciy.com/pricing](https://vciy.com/pricing) for fail-closed `.trivyignore.yaml` and OpenVEX exports, included automated code and patch verification with zero per-run fee, 1,000 MCP calls/hour, and batch VEX minting.

## 1-Click & Zero-Install Remote Streamable HTTP MCP

[![Add Remote HTTP MCP to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](cursor://anysphere.cursor-deeplink/mcp/install?name=vciy&config=eyJ1cmwiOiJodHRwczovL2FwcC52Y2l5LmNvbS9hcGkvdjEvbWNwIn0=)
[![Install Remote HTTP in VS Code](https://img.shields.io/badge/VS_Code-Install_Remote_HTTP-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white)](vscode:mcp/install?%7B%22name%22%3A%22vciy%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapp.vciy.com%2Fapi%2Fv1%2Fmcp%22%7D)

Connect **OpenAI Codex CLI**, **Claude Code**, **Cursor**, **Google Antigravity**, **Windsurf**, or **VS Code** directly to `https://app.vciy.com/api/v1/mcp` without installing a local binary:

```bash
# OpenAI Codex CLI (instant anonymous triage)
codex mcp add vciy --url https://app.vciy.com/api/v1/mcp

# OpenAI Codex CLI (authenticated with VCIY_API_KEY)
codex mcp add vciy --url https://app.vciy.com/api/v1/mcp --bearer-token-env-var VCIY_API_KEY

# Claude Code (instant anonymous triage)
claude mcp add --transport http vciy https://app.vciy.com/api/v1/mcp

# Claude Code (with API key)
claude mcp add --transport http vciy https://app.vciy.com/api/v1/mcp \
  --header "Authorization: Bearer $VCIY_API_KEY"
```

### Google Antigravity (`mcp_config.json`), Cursor, Windsurf & VS Code (`mcp.json`)

```json
{
  "mcpServers": {
    "vciy": {
      "url": "https://app.vciy.com/api/v1/mcp"
    }
  }
}
```

For authenticated vault minting and Practitioner batch endpoints, add `"headers": { "Authorization": "Bearer vk_..." }`.

## Agentic Commerce: Autonomous Agent Storefront (`ZeroClick`)

Autonomous security, compliance, and remediation agents can discover Vesper plans, self-provision keys, and settle subscriptions programmatically without human OAuth:

- **Machine-Readable Catalog & OpenAPI Manifest:** [https://agents.vciy.com/manifest.json](https://agents.vciy.com/manifest.json)
- **Agent Storefront Guide (`llms.txt`):** [https://agents.vciy.com/llms.txt](https://agents.vciy.com/llms.txt)
- **Plans:** **Community** (`1` stack, `1` seat, `5` decision records), **Practitioner** (`3` stacks, `3` seats, fail-closed `.trivyignore.yaml` & OpenVEX exports, batch VEX minting, included deep code verification), **Advisor** (`10` stacks, `5` seats), and **Custody** (unlimited stacks, `10` seats, auditor vault access), payable via `x402` (`USDC` on Base), `MPP`, Stripe Shared Payment Tokens (`spt_`), or hosted human checkout handoff (`{"checkout": true}`).
- **Authorization Headers:** Pass `Authorization: Bearer <vk_key>` on standard REST and MCP calls. When answering a `402` purchase challenge where `Authorization` carries a payment credential (`spt_...`), send the agent access key in `ZC-Agent-Authorization: Bearer <vk_key>`.

## Stdio Bridge (From Source, Node.js 20+)

For legacy stdio-only MCP hosts that cannot speak Streamable HTTP directly, build the zero-dependency TypeScript stdio bridge in this repository (`npm ci && npm run build`) and point your client at `dist/src/cli.js`:

```json
{
  "mcpServers": {
    "vciy": {
      "command": "node",
      "args": ["/path/to/vciy-mcp/dist/src/cli.js"],
      "env": {
        "VCIY_API_KEY": "optional-key-from-app.vciy.com-or-agents.vciy.com"
      }
    }
  }
}
```

## 9 MCP Tools Provided

| Tool | Auth | What it does |
|---|---|---|
| `vciy_crush_scan` | Optional | Crush raw Trivy, Grype, Snyk, SARIF 2.1.0, CycloneDX, OpenVEX, or CSV scanner dumps (up to 2 MiB). Isolates active [CISA KEV](https://vciy.com/kev) obligations from NVD-inflated noise, clears versions outside held ranges, and returns a 24h `claim_url` to unlock fail-closed `.trivyignore.yaml` and OpenVEX exports. |
| `vciy_audit_patch` | Optional | Fetch an upstream GitHub commit/PR `.patch`, public repository lockfile, or unified diff and verify patch completeness and sibling-handler exposure against held CVE receipts. |
| `vciy_claim_status` | Optional | Poll a staged `claim_id` returned by `vciy_crush_scan` or `vciy_audit_patch` to pull unlocked `.trivyignore.yaml` and OpenVEX artifacts automatically after browser or agent unlock. |
| `vciy_lookup_cve` | Optional | Multi-authority CVSS (CNA vs NVD vs secondary), CWE, [2026 CISA KEV](https://vciy.com/kev/2026) status and due date, FIRST EPSS score and percentile, public PoC count, affected ranges, fixed version, and dated source receipt URLs (`https://vciy.com/cve/CVE-...`). |
| `vciy_check_version` | Optional | Exact product version range check against held CVE ranges (`affected`, `not-affected`, or `unknown`). Unknown beats a false clear on ambiguous data. |
| `vciy_audit_vex` | Optional | Read-only audit of CycloneDX VEX (`1.4` to `1.6`), OpenVEX `v0.2.0`, and OASIS CSAF `2.0` JSON against live CISA KEV and NVD receipts. |
| `vciy_mint_record` | `VCIY_API_KEY` | Freezes a single dated [Vulnerability Decision Record](https://vciy.com/vdr) in the vciy vault with today's NVD, KEV, and EPSS evidence pinned beside your rationale. |
| `vciy_mint_vex_batch` | Practitioner (`$20/mo`) | Audits and batch-mints up to 50 CVEs from a VEX document in one idempotent call. Returns a free audit preview plus checkout link on Community. |
| `vciy_stage_deep_code_check` | Practitioner (`$20/mo`) | Runs automated [Vesper Sovereign AI](https://vciy.com/vesper) upstream fix-commit, sibling-handler, manifest, and static sink verification with zero per-run fee on Practitioner and above. |

## Intelligence Surfaces, Compliance Trackers & Companion MCP

- **Vesper Sovereign AI Workbench:** [https://vciy.com/vesper](https://vciy.com/vesper)
- **Vulnerability Decision Records (VDR):** [https://vciy.com/vdr](https://vciy.com/vdr)
- **Live CISA KEV Catalog & 2026 Additions:** [https://vciy.com/kev](https://vciy.com/kev) | [https://vciy.com/kev/2026](https://vciy.com/kev/2026)
- **Multi-Authority CVE & NVD Lag Scoreboard (`CC-BY-4.0`):** [https://vciy.com/scoreboard](https://vciy.com/scoreboard)
- **Practitioner Field Notes & Upstream Advisories:** [https://vciy.com/articles](https://vciy.com/articles) | [https://vciy.com/advisories](https://vciy.com/advisories)
- **Weekly Multi-Authority CVE Disagreements:** [https://vciy.com/disagreements](https://vciy.com/disagreements)
- **CycloneDX / OpenVEX Audit Gate & BOD 26-04 Tracker:** [https://vciy.com/vex](https://vciy.com/vex) | [https://vciy.com/compliance/bod-26-04](https://vciy.com/compliance/bod-26-04)
- **GitHub Action (`VoxellInc/vciy-action@v1`):** [https://github.com/VoxellInc/vciy-action](https://github.com/VoxellInc/vciy-action)
- **Companion Verified Docs & Contradiction MCP (`ai.voxell/forge`):** [Voxell Forge](https://voxell.ai/forge/) ([`VoxellInc/forge-mcp`](https://github.com/VoxellInc/forge-mcp), storefront [agents.voxell.ai](https://agents.voxell.ai/llms.txt))

## Live Receipt Badges

Embed a live CISA KEV or VEX receipt badge in any repository `README.md` or `SECURITY.md`:

```markdown
[![vciy CISA KEV](https://app.vciy.com/api/v1/badge/kev)](https://vciy.com/kev)
[![vciy VEX audit](https://app.vciy.com/api/v1/badge/vex?status=pass)](https://vciy.com/vex)
```

## Citation & License

Cite via [`CITATION.cff`](CITATION.cff). Apache-2.0 License. Copyright (c) 2026 Voxell, Inc.
