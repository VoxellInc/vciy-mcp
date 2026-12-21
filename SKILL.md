---
name: vciy-vesper-mcp
description: Crush Trivy, Grype, Snyk, and SARIF scanner dumps against 410,000+ dated multi-authority CVE receipts, audit upstream GitHub fix commits for unpatched sibling handlers, check exact product versions, audit CycloneDX/OpenVEX/CSAF against live CISA KEV items, self-provision via ZeroClick, and mint immutable Vulnerability Decision Records (@vciy/mcp v0.3.0). Works immediately with zero API key.
license: Apache-2.0
---

# vciy & Vesper Sovereign AI MCP (`@vciy/mcp` v0.3.0)

`@vciy/mcp` (`ai.voxell/vciy` in the official MCP Registry) connects coding agents and AppSec workflows to [vciy](https://vciy.com/mcp) and [Vesper Sovereign AI](https://vciy.com/vesper) over zero-install Streamable HTTP (`https://app.vciy.com/api/v1/mcp`).

## 1-Click & CLI Setup (Zero API Key Required)

```bash
# OpenAI Codex CLI (instant anonymous triage)
codex mcp add vciy --url https://app.vciy.com/api/v1/mcp

# OpenAI Codex CLI (authenticated with VCIY_API_KEY)
codex mcp add vciy --url https://app.vciy.com/api/v1/mcp --bearer-token-env-var VCIY_API_KEY

# Claude Code (instant anonymous triage)
claude mcp add --transport http vciy https://app.vciy.com/api/v1/mcp

# Claude Code (authenticated with VCIY_API_KEY)
claude mcp add --transport http vciy https://app.vciy.com/api/v1/mcp \
  --header "Authorization: Bearer $VCIY_API_KEY"
```

Cursor, Google Antigravity (`mcp_config.json`), Windsurf, and VS Code (`mcp.json`):

```json
{
  "mcpServers": {
    "vciy": {
      "url": "https://app.vciy.com/api/v1/mcp"
    }
  }
}
```

## Autonomous Agent Purchasing (`ZeroClick` Storefront)

Autonomous security and compliance agents can self-provision access or generate hosted human checkout links without interactive OAuth:

- **Catalog & Pricing Manifest:** `https://agents.vciy.com/manifest.json`
- **Agent Storefront Guide (`llms.txt`):** `https://agents.vciy.com/llms.txt`
- **Plans:** Community (`1` stack, `1` seat, `5` decision records), Practitioner (`3` stacks, `3` seats, `.trivyignore.yaml` & OpenVEX exports, batch VEX minting, included deep code verification), Advisor (`10` stacks, `5` seats), and Custody (unlimited stacks, `10` seats, auditor vault access).
- **Authorization Headers:** Send `Authorization: Bearer <vk_key>` on standard REST and MCP calls. When settling a `402` purchase challenge where `Authorization` carries a payment credential (`spt_...`), present the agent token in `ZC-Agent-Authorization: Bearer <vk_key>`.

## 12 MCP Tools

1. `vciy_crush_scan`: Crush raw Trivy, Grype, Snyk, SARIF 2.1.0, CycloneDX, OpenVEX, or CSV scanner dumps (up to 2 MiB) against dated multi-authority receipts and active [CISA KEV](https://vciy.com/kev) obligations.
2. `vciy_audit_patch`: Fetch an upstream GitHub commit/PR `.patch`, public repository lockfile, or unified diff and verify patch completeness and unpatched sibling-handler exposure.
3. `vciy_claim_status`: Poll a staged `claim_id` returned by `vciy_crush_scan` or `vciy_audit_patch` to retrieve unlocked `.trivyignore.yaml` and OpenVEX artifacts.
4. `vciy_lookup_cve`: Multi-authority CVSS (CNA vs NVD vs secondary), CWE, [CISA KEV](https://vciy.com/kev/2026) status and due date, FIRST EPSS score and percentile, public PoC count, affected ranges, fixed version, and dated source receipt URLs (`https://vciy.com/cve/CVE-...`).
5. `vciy_check_version`: Exact product version range check against held CVE ranges (`affected`, `not-affected`, or `unknown`; unknown beats a false clear).
6. `vciy_audit_vex`: Read-only audit of CycloneDX VEX (`1.4` to `1.6`), OpenVEX `v0.3.0`, and OASIS CSAF `2.0` JSON against live CISA KEV and NVD receipts.
7. `vciy_mint_record`: Freeze a dated [Vulnerability Decision Record](https://vciy.com/vdr) in the vciy vault with today's NVD, KEV, and EPSS evidence pinned beside your rationale.
8. `vciy_mint_vex_batch`: Audit and batch-mint up to 50 CVEs from a VEX document in one idempotent call.
9. `vciy_stage_deep_code_check`: Run automated [Vesper Sovereign AI](https://vciy.com/vesper) upstream fix-commit, sibling-handler, manifest, and static sink verification.
10. `vciy_scan_repo_or_lockfile`: Scan a public GitHub repository URL (`owner/repo`) or raw lockfile against 381k+ dated CVE receipts and stage a free 72-hour Preon Auto-RAG preview.
11. `vciy_ingest_corpus`: Create a free 72-hour ephemeral Preon Auto-RAG + Contradiction X-Ray corpus or idempotently append CI docs to a `$49` 12-month corpus.
12. `vciy_query_corpus`: Run cited Preon `384d` + `r2-v4` retrieval and Contradiction X-Ray queries over an ephemeral or `$49` durable VDR corpus.
