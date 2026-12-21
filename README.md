# @vciy/mcp

[![VoxellInc/vciy-mcp MCP server](https://glama.ai/mcp/servers/VoxellInc/vciy-mcp/badges/score.svg)](https://glama.ai/mcp/servers/VoxellInc/vciy-mcp)
[![vciy MCP connector](https://glama.ai/mcp/connectors/ai.voxell/vciy/badges/score.svg)](https://glama.ai/mcp/connectors/ai.voxell/vciy)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-ai.voxell%2Fvciy-0d6b4a)](https://registry.modelcontextprotocol.io)
[![AI Docs Truth](https://api.voxell.ai/badge/github.com/voxellinc/vciy-mcp.svg)](https://voxell.ai/audit/)
[![OpenVEX Verified](https://app.vciy.com/badge/openvex.svg)](https://vciy.com/verify)
[![Live CISA KEV](https://app.vciy.com/badge/kev.svg)](https://vciy.com/kev)

Model Context Protocol (MCP) server (`v0.3.0`, registry ID `ai.voxell/vciy`) for **[vciy](https://vciy.com/mcp)**, **[app.vciy.com](https://app.vciy.com/)**, and **[Vesper Sovereign AI](https://vciy.com/vesper)**: crush Trivy, Grype, Snyk, and SARIF scanner dumps against 418,000+ dated multi-authority CVE receipts, audit upstream GitHub fix commits for unpatched sibling handlers, check exact product versions, gate CycloneDX/OpenVEX/CSAF against active [CISA KEV](https://vciy.com/kev) items, and mint immutable [Vulnerability Decision Records (VDRs)](https://vciy.com/vdr).

Works immediately with **no API key** for initial scanner crushing (5 runs/hour), patch audits (2 live audits/hour), and CVE/version/VEX lookups (20 calls/hour per network). Add a free `VCIY_API_KEY` from [app.vciy.com/app/api-keys](https://app.vciy.com/app/api-keys) (Community includes 1 stack and up to 5 decision records), self-provision autonomously via [agents.vciy.com](https://agents.vciy.com/manifest.json), or upgrade to **Practitioner ($20/month or $200/year)** at [vciy.com/pricing](https://vciy.com/pricing) for fail-closed `.trivyignore.yaml` and OpenVEX exports, included automated code and patch verification with zero per-run fee, 1,000 MCP calls/hour, and batch VEX minting.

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

For authenticated vault minting and Practitioner batch endpoints, add `"headers": { "Authorization": "Bearer <key>" }` or `"headers": { "ZC-Agent-Authorization": "Bearer vk_..." }`.

## Zero-Install Stdio Bridge (`npx -y github:VoxellInc/vciy-mcp`) & Docker

For stdio-only MCP clients (Node.js 20+), run the prebuilt zero-dependency bridge directly from GitHub:

```json
{
  "mcpServers": {
    "vciy": {
      "command": "npx",
      "args": ["-y", "github:VoxellInc/vciy-mcp"],
      "env": {
        "VCIY_API_KEY": "optional-key-from-app.vciy.com",
        "ZC_AGENT_KEY": "optional-vk-key-from-agents.vciy.com"
      }
    }
  }
}
```

Or build and run the non-root container (`Dockerfile` + `glama.json` included for [Glama MCP inspection](https://glama.ai/mcp/servers/VoxellInc/vciy-mcp/score)):

```bash
docker build -t vciy-mcp .
docker run --rm -i -e VCIY_API_KEY="$VCIY_API_KEY" vciy-mcp
```

## Agentic Commerce: Autonomous Agent Storefront (`ZeroClick`)

Autonomous security, compliance, and remediation agents can discover Vesper plans, self-provision keys, and settle subscriptions programmatically without human OAuth:

- **Machine-Readable Catalog & OpenAPI Manifest:** [https://agents.vciy.com/manifest.json](https://agents.vciy.com/manifest.json)
- **Agent Storefront Guide (`llms.txt`):** [https://agents.vciy.com/llms.txt](https://agents.vciy.com/llms.txt)
- **Plans:** **Community** (`1` stack, `1` seat, `5` decision records), **Practitioner** (`3` stacks, `3` seats, fail-closed `.trivyignore.yaml` & OpenVEX exports, batch VEX minting, included deep code verification), **Advisor** (`10` stacks, `5` seats), and **Custody** (unlimited stacks, `10` seats, auditor vault access), payable via `x402` (`USDC` on Base), `MPP`, Stripe Shared Payment Tokens (`spt_`), or hosted human checkout handoff (`{"checkout": true}`).
- **Authorization Headers:** Pass `Authorization: Bearer <vk_key>` on standard REST and MCP calls. When answering a `402` purchase challenge where `Authorization` carries a payment credential (`spt_...`), send the agent access key in `ZC-Agent-Authorization: Bearer <vk_key>`.

## 9 MCP Tools Provided

| Tool | Auth | What it does |
|---|---|---|
| `vciy_crush_scan` | Optional | Crush raw Trivy, Grype, Snyk, SARIF 2.1.0, CycloneDX, OpenVEX, or CSV scanner dumps (up to 2 MiB). Isolates active [CISA KEV](https://vciy.com/kev) obligations from NVD-inflated noise, clears versions outside held ranges, and returns a 24h `claim_url` to unlock fail-closed `.trivyignore.yaml` and OpenVEX exports. |
| `vciy_audit_patch` | Optional | Fetch an upstream GitHub commit/PR `.patch`, public repository lockfile, or unified diff and verify patch completeness and sibling-handler exposure against held CVE receipts. |
| `vciy_claim_status` | Optional | Poll a staged `claim_id` returned by `vciy_crush_scan` or `vciy_audit_patch` to pull unlocked `.trivyignore.yaml` and OpenVEX artifacts automatically after browser or agent unlock. |
| `vciy_lookup_cve` | Optional | Multi-authority CVSS (CNA vs NVD vs secondary), CWE, [2026 CISA KEV](https://vciy.com/kev/2026) status and due date, FIRST EPSS score and percentile, public PoC count, affected ranges, fixed version, and dated source receipt URLs (`https://vciy.com/cve/CVE-...`). |
| `vciy_check_version` | Optional | Exact product version range check against held CVE ranges (`affected`, `not-affected`, or `unknown`). Unknown beats a false clear on ambiguous data. |
| `vciy_audit_vex` | Optional | Read-only audit of CycloneDX VEX (`1.4` to `1.6`), OpenVEX `v0.3.0`, and OASIS CSAF `2.0` JSON against live CISA KEV and NVD receipts. |
| `vciy_mint_record` | `VCIY_API_KEY` | Freezes a single dated [Vulnerability Decision Record](https://vciy.com/vdr) in the vciy vault with today's NVD, KEV, and EPSS evidence pinned beside your rationale. |
| `vciy_mint_vex_batch` | Practitioner (`$20/mo`) | Audits and batch-mints up to 50 CVEs from a VEX document in one idempotent call. Returns a free audit preview plus checkout link on Community. |
| `vciy_stage_deep_code_check` | Practitioner (`$20/mo`) | Runs automated [Vesper Sovereign AI](https://vciy.com/vesper) upstream fix-commit, sibling-handler, manifest, and static sink verification with zero per-run fee on Practitioner and above. |

## Terms and reliance

Informational only, not security advice. Verify with the vendor of the affected product before you act. Every tool result carries `terms_url` and `disclaimer`, both in its JSON text and in `_meta`, and JSON-RPC errors carry them in `error.data`. Use is subject to the [vciy Terms of Service](https://vciy.com/terms), and every web purchase asks you to agree to them before you pay. By calling the service, or continuing to use it, you accept the Terms on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. Pass `accept_terms` (the version, or `false` to refuse) as a tool argument; sending nothing is acceptance by continued use.

## Intelligence Surfaces, Compliance Trackers & Companion MCP

- **VCIY MCP Hub & Interactive Console:** [https://vciy.com/mcp](https://vciy.com/mcp) | [https://app.vciy.com/](https://app.vciy.com/)
- **Vesper Sovereign AI Workbench:** [https://vciy.com/vesper](https://vciy.com/vesper)
- **Vulnerability Decision Records (VDR) & Trust Provenance:** [https://vciy.com/vdr](https://vciy.com/vdr) | [https://vciy.com/trust](https://vciy.com/trust)
- **Frontier LLM CVE, CISA KEV & OpenVEX Safety Leaderboard:** [https://vciy.com/leaderboard](https://vciy.com/leaderboard) ([machine-readable `leaderboard.md`](https://vciy.com/leaderboard.md))
- **Client-Side WebCrypto OpenVEX, CycloneDX & SHA-256 Receipt Verifier:** [https://vciy.com/verify](https://vciy.com/verify) ([`verify.md`](https://vciy.com/verify.md))
- **Live CISA KEV Catalog, This Week & 2026 Additions:** [https://vciy.com/kev](https://vciy.com/kev) | [https://vciy.com/kev/this-week](https://vciy.com/kev/this-week) | [https://vciy.com/kev/2026](https://vciy.com/kev/2026)
- **Scanner Comparisons & Vendor KEV Hubs:** [Trivy & Grype Scanner Noise vs Vesper](https://vciy.com/compare/trivy-grype-scanner-noise-vs-vesper) | [Cisco KEV Patch Audit](https://vciy.com/compare/cisco-kev-patch-audit) ([Cisco](https://vciy.com/vendor/cisco)) | [Fortinet KEV Patch Triage](https://vciy.com/compare/fortinet-kev-patch-triage) ([Fortinet](https://vciy.com/vendor/fortinet)) | [Microsoft](https://vciy.com/vendor/microsoft)
- **Multi-Authority CVE & NVD Lag Scoreboard (`CC-BY-4.0`):** [https://vciy.com/scoreboard](https://vciy.com/scoreboard)
- **Practitioner Field Notes & Upstream Advisories:** [https://vciy.com/articles](https://vciy.com/articles) | [https://vciy.com/advisories](https://vciy.com/advisories)
- **Weekly Multi-Authority CVE Disagreements:** [https://vciy.com/disagreements](https://vciy.com/disagreements)
- **CycloneDX / OpenVEX Audit Gate & BOD 26-04 Tracker:** [https://vciy.com/vex](https://vciy.com/vex) | [https://vciy.com/compliance/bod-26-04](https://vciy.com/compliance/bod-26-04)
- **GitHub Action (`VoxellInc/vciy-action@v1`):** [https://github.com/VoxellInc/vciy-action](https://github.com/VoxellInc/vciy-action)
- **Open Engineering & MCP Hub:** [https://voxellinc.github.io](https://voxellinc.github.io) | [Streamable HTTP MCP Setup](https://voxellinc.github.io/mcp/)
- **Companion Primary-Source & Verified Docs MCP (`ai.voxell/forge`, `87%` answer@1):** [Zero-Install Live MCP Browser Inspector](https://voxell.ai/mcp/#mcp-live-demo), [Published Primary-Source Retrieval Receipts (SEC EDGAR, USPTO, NASA, arXiv)](https://voxell.ai/retrieval/), [Frontier Contradiction & MCP Leaderboard](https://voxell.ai/leaderboard/), [Voxell Forge](https://voxell.ai/forge/), and [AI Docs Truth Audit](https://voxell.ai/audit/) ([`VoxellInc/forge-mcp`](https://github.com/VoxellInc/forge-mcp), storefront [agents.voxell.ai](https://agents.voxell.ai/llms.txt))

## Citation & License

Apache-2.0 License. Copyright (c) 2026 Voxell, Inc.

## v0.3.0 Auto-RAG & Public Repo Scan Tools

- `vciy_scan_repo_or_lockfile`: Scan a public GitHub repository (`owner/repo`) or raw lockfile against 381k+ dated CVE receipts and stage a free 72-hour Preon Auto-RAG preview.
- `vciy_ingest_corpus`: Create a free 72-hour ephemeral Preon Auto-RAG + Contradiction X-Ray corpus or idempotently append CI docs to a `$49` 12-month corpus.
- `vciy_query_corpus`: Run cited Preon `384d` + `r2-v4` retrieval and Contradiction X-Ray queries over an ephemeral or `$49` durable VDR corpus.
- Gated MCP tools return `HTTP 200` (`isError: false`) structured claim cards (`action_required: "claim_or_counter_checkout"`) so coding agents hand off checkout URLs cleanly instead of crashing tool loops.
