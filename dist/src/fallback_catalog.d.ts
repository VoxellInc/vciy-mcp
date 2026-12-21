export declare const OFFLINE_INITIALIZE_RESULT: {
    readonly _meta: {
        readonly disclaimer: "Informational only, not security advice. Verify with the vendor of the affected product before you act.";
        readonly terms_url: "https://vciy.com/terms";
    };
    readonly capabilities: {
        readonly tools: {
            readonly listChanged: false;
        };
    };
    readonly instructions: "Deterministic CVE intelligence, version checks, CycloneDX/OpenVEX/CSAF KEV-conflict auditing, and immutable Vulnerability Decision Records (VDRs) by vciy (https://vciy.com). Unknown beats a false clear. Informational only, not security advice. Verify with the vendor of the affected product before you act. By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
    readonly protocolVersion: "2025-03-26";
    readonly serverInfo: {
        readonly icons: readonly [{
            readonly mimeType: "image/svg+xml";
            readonly sizes: readonly ["any"];
            readonly src: "/favicon.svg";
        }];
        readonly name: "vciy-mcp";
        readonly title: "vciy CVE & VEX Intelligence";
        readonly version: "0.3.0";
    };
};
export declare const OFFLINE_TOOLS_LIST_RESULT: {
    readonly _meta: {
        readonly disclaimer: "Informational only, not security advice. Verify with the vendor of the affected product before you act.";
        readonly terms_url: "https://vciy.com/terms";
    };
    readonly tools: readonly [{
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: true;
            readonly openWorldHint: false;
            readonly readOnlyHint: true;
            readonly title: "Look Up Multi-Authority CVE Facts";
        };
        readonly description: "Look up dated, multi-authority facts for a CVE (CNA vs NVD vs secondary CVSS, CWE, CISA KEV status and due date, FIRST EPSS score and percentile, public PoC count, affected ranges, fixed version, and per-field source receipt URLs). By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly cve: {
                    readonly description: "CVE identifier, e.g. CVE-2021-44228.";
                    readonly examples: readonly ["CVE-2021-44228"];
                    readonly pattern: "^CVE-[0-9]{4}-[0-9]{4,}$";
                    readonly type: "string";
                };
            };
            readonly required: readonly ["cve"];
            readonly type: "object";
        };
        readonly name: "vciy_lookup_cve";
        readonly title: "Look Up Multi-Authority CVE Facts";
    }, {
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: true;
            readonly openWorldHint: false;
            readonly readOnlyHint: true;
            readonly title: "Check Product Version Against CVE Ranges";
        };
        readonly description: "Check whether a specific product version falls inside a CVE's held affected ranges. Enforces unknown-beats-a-false-clear: returns 'affected', 'not-affected', or 'unknown' with the matched range and fixed version. By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly cve: {
                    readonly description: "CVE identifier, e.g. CVE-2024-23113.";
                    readonly examples: readonly ["CVE-2021-44228"];
                    readonly pattern: "^CVE-[0-9]{4}-[0-9]{4,}$";
                    readonly type: "string";
                };
                readonly product: {
                    readonly description: "Optional product name when the CVE covers multiple products.";
                    readonly type: "string";
                };
                readonly version: {
                    readonly description: "Exact version string running in your stack, e.g. 7.2.4 or 2.14.1.";
                    readonly type: "string";
                };
            };
            readonly required: readonly ["cve", "version"];
            readonly type: "object";
        };
        readonly name: "vciy_check_version";
        readonly title: "Check Product Version Against CVE Ranges";
    }, {
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: true;
            readonly openWorldHint: false;
            readonly readOnlyHint: true;
            readonly title: "Audit CycloneDX, OpenVEX, or CSAF Against CISA KEV";
        };
        readonly description: "Read-only audit of a CycloneDX VEX (1.4-1.6), OpenVEX v0.2.0, or OASIS CSAF 2.0 JSON document against live CISA KEV, NVD, and EPSS receipts. Flags KEV conflicts (claiming not_affected on an actively exploited KEV CVE) and missing human signer attribution. Stores nothing. By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly fail_on: {
                    readonly description: "Optional comma-separated failure gates: kev_conflict, missing_author.";
                    readonly type: "string";
                };
                readonly vex_json: {
                    readonly description: "Raw JSON string of the CycloneDX VEX, OpenVEX v0.2.0, or CSAF 2.0 document (up to 512 KB).";
                    readonly type: "string";
                };
            };
            readonly required: readonly ["vex_json"];
            readonly type: "object";
        };
        readonly name: "vciy_audit_vex";
        readonly title: "Audit CycloneDX, OpenVEX, or CSAF Against CISA KEV";
    }, {
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: true;
            readonly openWorldHint: false;
            readonly readOnlyHint: false;
            readonly title: "Mint Immutable Vulnerability Decision Record";
        };
        readonly description: "Freeze a single immutable Vulnerability Decision Record (VDR) in the vciy vault with today's dated NVD, CISA KEV, and EPSS receipts pinned beside your rationale. Requires VCIY_API_KEY (free Community tier includes up to 5 lifetime; Practitioner at $20/mo is unlimited). By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly cve: {
                    readonly description: "CVE identifier.";
                    readonly examples: readonly ["CVE-2021-44228"];
                    readonly pattern: "^CVE-[0-9]{4}-[0-9]{4,}$";
                    readonly type: "string";
                };
                readonly idempotency_key: {
                    readonly description: "Optional idempotency key (up to 128 chars).";
                    readonly type: "string";
                };
                readonly product: {
                    readonly description: "Optional product name.";
                    readonly type: "string";
                };
                readonly rationale: {
                    readonly description: "Defensible engineering rationale for this call (up to 2,000 chars).";
                    readonly type: "string";
                };
                readonly review_by: {
                    readonly description: "Optional YYYY-MM-DD review date for deferrals.";
                    readonly type: "string";
                };
                readonly verdict: {
                    readonly description: "Decision verdict (accept, defer, investigation, investigation_closed, mitigated, not_affected, patch_by).";
                    readonly type: "string";
                };
                readonly version: {
                    readonly description: "Optional version string.";
                    readonly type: "string";
                };
            };
            readonly required: readonly ["cve", "verdict", "rationale"];
            readonly type: "object";
        };
        readonly name: "vciy_mint_record";
        readonly title: "Mint Immutable Vulnerability Decision Record";
    }, {
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: true;
            readonly openWorldHint: false;
            readonly readOnlyHint: false;
            readonly title: "Audit and Batch-Mint Decision Records from VEX";
        };
        readonly description: "Audit a CycloneDX VEX, OpenVEX, or CSAF document and batch-mint up to 50 immutable Vulnerability Decision Records in one call, returning proof URLs for every entry. Requires Practitioner ($20/mo) or higher; returns a free audit preview plus direct checkout link if called on Community. By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly fail_on: {
                    readonly description: "Optional comma-separated gates (kev_conflict, missing_author); aborts minting if triggered.";
                    readonly type: "string";
                };
                readonly fallback_author: {
                    readonly description: "Optional fallback signer attribution when an entry omits an author.";
                    readonly type: "string";
                };
                readonly idempotency_key: {
                    readonly description: "Optional idempotency key (up to 128 chars).";
                    readonly type: "string";
                };
                readonly vex_json: {
                    readonly description: "Raw CycloneDX VEX, OpenVEX, or CSAF JSON document.";
                    readonly type: "string";
                };
            };
            readonly required: readonly ["vex_json"];
            readonly type: "object";
        };
        readonly name: "vciy_mint_vex_batch";
        readonly title: "Audit and Batch-Mint Decision Records from VEX";
    }, {
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: false;
            readonly openWorldHint: true;
            readonly readOnlyHint: false;
            readonly title: "Run Code & Patch Verification";
        };
        readonly description: "Run automated code, manifest, and upstream fix-commit verification for a CVE against your repository URL, commit, or snippet. Included on Practitioner ($20/mo) and above; returns an instant upgrade link when called on Community or without an API key. By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly chain_id: {
                    readonly description: "Optional existing VDR chain ID to attach the completed report to.";
                    readonly type: "string";
                };
                readonly code_snippet: {
                    readonly description: "Optional code path, call stack, or dependency manifest snippet (up to 8,000 chars).";
                    readonly type: "string";
                };
                readonly cve: {
                    readonly description: "CVE identifier, e.g. CVE-2024-6387.";
                    readonly examples: readonly ["CVE-2021-44228"];
                    readonly pattern: "^CVE-[0-9]{4}-[0-9]{4,}$";
                    readonly type: "string";
                };
                readonly repo_url: {
                    readonly description: "Optional repository, PR, or commit URL (up to 300 chars).";
                    readonly type: "string";
                };
            };
            readonly required: readonly ["cve"];
            readonly type: "object";
        };
        readonly name: "vciy_stage_deep_code_check";
        readonly title: "Run Code & Patch Verification";
    }, {
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: true;
            readonly openWorldHint: false;
            readonly readOnlyHint: true;
            readonly title: "Crush Trivy, Grype, SARIF, or SBOM Scanner Noise";
        };
        readonly description: "Evaluate Trivy, Grype, Snyk, SARIF 2.1.0, CycloneDX, OpenVEX, or CSV scanner findings against multi-authority CISA KEV, CNA, NVD, and FIRST EPSS receipts (5 free runs/hr). Returns the full category scoreboard, Vesper's verified 3-bullet executive brief, and the first 5 row rebuttals free; stages rows 6..N, fail-closed .trivyignore.yaml, and OpenVEX behind a 24h claim_url ($20/mo Practitioner). By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly scan_input: {
                    readonly description: "Raw Trivy, Grype, Snyk, SARIF, CycloneDX, OpenVEX, CSV, or newline CVE/package list (up to 2 MiB).";
                    readonly type: "string";
                };
                readonly use_sample: {
                    readonly description: "Optional: set true to run against Vesper's 18-CVE container sample fixture.";
                    readonly type: "boolean";
                };
            };
            readonly type: "object";
        };
        readonly name: "vciy_crush_scan";
        readonly title: "Crush Trivy, Grype, SARIF, or SBOM Scanner Noise";
    }, {
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: true;
            readonly openWorldHint: true;
            readonly readOnlyHint: true;
            readonly title: "Audit Upstream GitHub Fix Commit or Repo for Sibling Bugs";
        };
        readonly description: "Fetch an upstream GitHub commit/PR .patch, public repository lockfile, or code snippet and verify patch completeness and sibling-handler exposure against held CVE receipts (2 free live audits/hr; unlimited on Practitioner $20/mo). By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly cve: {
                    readonly description: "CVE identifier, e.g. CVE-2026-56780.";
                    readonly examples: readonly ["CVE-2021-44228"];
                    readonly pattern: "^CVE-[0-9]{4}-[0-9]{4,}$";
                    readonly type: "string";
                };
                readonly preset: {
                    readonly description: "Optional preset fixture: modoboa or rustypaste.";
                    readonly type: "string";
                };
                readonly target: {
                    readonly description: "GitHub commit/PR URL, owner/repo, or code/lockfile snippet.";
                    readonly type: "string";
                };
            };
            readonly type: "object";
        };
        readonly name: "vciy_audit_patch";
        readonly title: "Audit Upstream GitHub Fix Commit or Repo for Sibling Bugs";
    }, {
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: true;
            readonly openWorldHint: false;
            readonly readOnlyHint: true;
            readonly title: "Poll Staged Vesper Claim Unlock & Pull Exports";
        };
        readonly description: "Check whether a staged Vesper claim_id has been unlocked in the browser (or via Practitioner API key) and retrieve the unlocked .trivyignore.yaml, OpenVEX v0.2.0, and full row rebuttals. By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly claim_id: {
                    readonly description: "Claim identifier returned by vciy_crush_scan or vciy_audit_patch (clm_...).";
                    readonly type: "string";
                };
            };
            readonly required: readonly ["claim_id"];
            readonly type: "object";
        };
        readonly name: "vciy_claim_status";
        readonly title: "Poll Staged Vesper Claim Unlock & Pull Exports";
    }, {
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: true;
            readonly openWorldHint: true;
            readonly readOnlyHint: true;
            readonly title: "Scan Public GitHub Repo, Image Tag, or Lockfile";
        };
        readonly description: "Deterministic zero-key scan of a public GitHub repository URL, container image tag, or dependency lockfile against held CNA, NIST NVD, and CISA KEV version ranges. Returns placed findings, fail-closed .trivyignore.yaml preview with canonical receipt links, and a prefilled Counter claim link. By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly lockfile_name: {
                    readonly description: "Optional lockfile filename, e.g. package-lock.json, go.mod, requirements.txt, Cargo.lock.";
                    readonly maxLength: 120;
                    readonly type: "string";
                };
                readonly lockfile_text: {
                    readonly description: "Optional raw lockfile contents (up to 512 KB).";
                    readonly maxLength: 524288;
                    readonly type: "string";
                };
                readonly target: {
                    readonly description: "Optional github.com/{owner}/{repo} or {image}:{tag}.";
                    readonly maxLength: 240;
                    readonly type: "string";
                };
            };
            readonly type: "object";
        };
        readonly name: "vciy_scan_repo_or_lockfile";
        readonly title: "Scan Public GitHub Repo, Image Tag, or Lockfile";
    }, {
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: true;
            readonly openWorldHint: false;
            readonly readOnlyHint: false;
            readonly title: "Ingest 72h Ephemeral or Durable Auto-RAG Corpus";
        };
        readonly description: "Zero-key 72-hour Ephemeral Auto-RAG ingest (or authenticated --append with VCIY_CORPUS_KEY) over repository security policies, manifests, and lockfiles. Runs Contradiction X-Ray against live CISA KEV and OTel attributes and returns a live MCP endpoint, preview URL, and $49 Keep Corpus checkout link. By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly commit_sha: {
                    readonly description: "Optional git commit SHA for idempotent CI --append.";
                    readonly maxLength: 96;
                    readonly type: "string";
                };
                readonly corpus_key: {
                    readonly description: "Optional persistent vciy_ck_... corpus key for durable --append.";
                    readonly maxLength: 128;
                    readonly type: "string";
                };
                readonly doc_path: {
                    readonly description: "Optional document filename, e.g. SECURITY.md.";
                    readonly maxLength: 140;
                    readonly type: "string";
                };
                readonly doc_text: {
                    readonly description: "Optional policy, runbook, or architecture markdown text.";
                    readonly maxLength: 262144;
                    readonly type: "string";
                };
                readonly docs: {
                    readonly description: "Optional batch of repository policy, runbook, or handbook markdown files for multi-doc Contradiction X-Ray.";
                    readonly items: {
                        readonly additionalProperties: false;
                        readonly properties: {
                            readonly path: {
                                readonly description: "Document path, e.g. SECURITY.md.";
                                readonly maxLength: 140;
                                readonly type: "string";
                            };
                            readonly text: {
                                readonly description: "Document markdown or plain text.";
                                readonly maxLength: 262144;
                                readonly type: "string";
                            };
                        };
                        readonly required: readonly ["text"];
                        readonly type: "object";
                    };
                    readonly maxItems: 50;
                    readonly type: "array";
                };
                readonly lockfile: {
                    readonly description: "Optional dependency lockfile text.";
                    readonly maxLength: 262144;
                    readonly type: "string";
                };
                readonly otel_idents: {
                    readonly description: "Optional runtime OpenTelemetry service:version identities.";
                    readonly items: {
                        readonly maxLength: 160;
                        readonly type: "string";
                    };
                    readonly maxItems: 50;
                    readonly type: "array";
                };
                readonly repo: {
                    readonly description: "Repository label or owner/repo.";
                    readonly maxLength: 160;
                    readonly type: "string";
                };
            };
            readonly type: "object";
        };
        readonly name: "vciy_ingest_corpus";
        readonly title: "Ingest 72h Ephemeral or Durable Auto-RAG Corpus";
    }, {
        readonly annotations: {
            readonly destructiveHint: false;
            readonly idempotentHint: true;
            readonly openWorldHint: false;
            readonly readOnlyHint: true;
            readonly title: "Query Ephemeral or Durable Auto-RAG VDR Corpus";
        };
        readonly description: "Run a cited RAG query over an ephemeral (preview_token) or durable (corpus_id / corpus_key) VDR corpus. Returns verbatim passages, CVE receipt URLs, Contradiction X-Ray flags, remaining query balance, and upgrade link. By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and represent that you are authorized to do so. To say so explicitly send accept_terms=2026-12-05 (or the header VCIY-Accept-Terms). accept_terms=false refuses, and the call is not served. If you send nothing and proceed, acceptance is recorded as given by continued use.";
        readonly inputSchema: {
            readonly additionalProperties: false;
            readonly properties: {
                readonly accept_terms: {
                    readonly default: "continued_use";
                    readonly description: "Your answer to the Terms of Service (https://vciy.com/terms): 2026-12-05 accepts that version explicitly, false refuses and the call is not served, omitted means accepted by continued use.";
                    readonly type: readonly ["string", "boolean"];
                };
                readonly corpus_id: {
                    readonly description: "Optional corpus identifier (arc_...).";
                    readonly maxLength: 64;
                    readonly type: "string";
                };
                readonly corpus_key: {
                    readonly description: "Optional durable corpus key (vciy_ck_...).";
                    readonly maxLength: 128;
                    readonly type: "string";
                };
                readonly preview_token: {
                    readonly description: "Ephemeral or durable preview token (ar_...).";
                    readonly maxLength: 64;
                    readonly type: "string";
                };
                readonly query: {
                    readonly description: "Natural-language question over indexed docs, manifests, and CVE receipts.";
                    readonly maxLength: 1000;
                    readonly type: "string";
                };
                readonly top_k: {
                    readonly description: "Maximum passages to return (1 to 10).";
                    readonly maximum: 10;
                    readonly minimum: 1;
                    readonly type: "integer";
                };
            };
            readonly required: readonly ["query"];
            readonly type: "object";
        };
        readonly name: "vciy_query_corpus";
        readonly title: "Query Ephemeral or Durable Auto-RAG VDR Corpus";
    }];
};
