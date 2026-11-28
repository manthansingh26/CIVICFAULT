# CIVICFAULT

Crash-test a fictional public-service journey before a citizen faces a dead end. CIVICFAULT models explicit AND/OR prerequisites, injects combinations of synthetic access failures, reports blocked steps and a minimal failure set, and compares a proposed recovery path against the same reproducible cases.

## Run locally

Requires Node.js 20 or newer. The deterministic demo has no package dependencies or API key.

```sh
npm test
npm start
```

Open <http://localhost:4173>. Start with **Run guided demo** or choose **Test this scenario** to reproduce the mobile-verification failure. The workspace includes a visual SVG workflow editor: add and move nodes, edit properties, and connect prerequisites using AND/OR rules. The assisted-review candidate succeeds only if both the authorised reviewer and physical ID conditions are available. Remove enrollment proof to see the invariant block completion. Use **Run comparison** to evaluate all 32 combinations, and the failure heatmap to load a case into the simulator. The Evidence Centre exports saved runs as CSV; **Export evidence** downloads a JSON snapshot.

## Optional AI extraction

Copy `.env.example` to `.env`, set `GEMINI_API_KEY`, export those variables into the server process, and run `npm start`. `GEMINI_MODEL` can select a supported model. The server provides bounded structured requirement extraction and an optional Gemini tool-calling investigation that invokes allowlisted deterministic application tools. Requirement text is sent to Gemini only when a server key is configured. Drafts are validated, previewed, and held until a person approves; tool calls cannot mutate workflow rules. Use only fictional or authorised source text. Without a key, the investigation runs in explicitly labeled deterministic demo mode and makes no model call.

## What the prototype supports

- Fixed-point reachability over explicit AND/OR prerequisite rules.
- Synthetic profile selection, including all 32 combinations of five conditions.
- Separate recovery-route fault injection and mandatory-invariant preservation.
- Exact smallest failure-set search up to ten unavailable conditions.
- Regression comparison, browser-local run history, and JSON/CSV evidence export.
- Interactive SVG workflow editing with AND/OR connections, validation, local persistence, JSON import and download.
- Optional server-side structured requirement extraction and bounded tool calling with analyst approval.
- Computed resilience fingerprint and per-case 32-profile failure heatmap.
- Landing page, guided walkthrough, architecture and submission materials, Graphify map, and CI checks.
- Responsive browser interface with reduced-motion and keyboard focus support.

## Model limits and responsible use

The bundled student-grant journey and profiles are fictional. No live public service is contacted, and no personal information is required. Results describe the rules entered into this prototype; they do not establish legal policy, service reliability, or real-world citizen impact. AI extraction is a proposal aid, not a source of authority. Verify every rule and ambiguity against an authorised source before using a model operationally.

This is a local prototype, not a production service. It has no account system, shared database, authenticated team storage, PDF extraction, or public deployment configuration. The visual workflow editor is browser-local and is not collaborative.

## Project map

- `engine.js` — model validation, reachability solver, subset analysis and profile regression.
- `engine.test.js` — deterministic checks using Node's built-in test runner.
- `ai-provider.js`, `agent-tools.js` — optional Gemini draft extraction and bounded function-calling investigation over deterministic tools.
- `app.js`, `index.html`, `styles.css` — simulation workspace, visual workflow editor, recovery and evidence interactions.
- `landing.html`, `landing.css`, `landing.js` — product landing page with computed benchmark figures.
- `engine.js`, `benchmark.mjs` — solver, profile enumeration and measured regression/fingerprint.
- `server.mjs` — local server and server-side AI endpoints.
- `docs/`, `submission/`, `submission-assets/` — architecture, benchmark method, demo materials and diagrams.
- `graphify-out/` — interactive code/document relationship graph and audit report.
