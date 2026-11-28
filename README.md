# CIVICFAULT

Crash-test a fictional public-service journey before a citizen faces a dead end. CIVICFAULT models explicit AND/OR prerequisites, injects combinations of synthetic access failures, reports blocked steps and a minimal failure set, and compares a proposed recovery path against the same reproducible cases.

## Run locally

Requires Node.js 20 or newer. The deterministic demo has no package dependencies or API key.

```sh
npm test
npm start
```

Open <http://localhost:4173>. Choose **Test this scenario** to reproduce the baseline mobile-verification failure. The assisted-review candidate succeeds only if both the authorised reviewer and physical ID conditions are available. Remove enrollment proof to see the invariant block completion. Use **Run comparison** to evaluate all 32 combinations, and **Evidence centre** to review saved runs or export CSV. **Export evidence** downloads a JSON snapshot.

## Optional AI extraction

Copy `.env.example` to `.env`, set `GEMINI_API_KEY`, and run the server with those environment variables. `GEMINI_MODEL` can select a supported model. Requirement text is sent to Gemini only when a server key is configured. The response is bounded, parsed as structured JSON, validated, previewed, and held until a person approves it. It never changes the active workflow automatically. Use only fictional or authorised source text.

## What the prototype supports

- Fixed-point reachability over explicit AND/OR prerequisite rules.
- Synthetic profile selection, including all 32 combinations of five conditions.
- Separate recovery-route fault injection and mandatory-invariant preservation.
- Exact smallest failure-set search up to ten unavailable conditions.
- Regression comparison, browser-local run history, and JSON/CSV evidence export.
- JSON workflow editing, validation, local persistence, import and download.
- Optional server-side structured requirement extraction with analyst approval.
- Responsive browser interface with reduced-motion and keyboard focus support.

## Model limits and responsible use

The bundled student-grant journey and profiles are fictional. No live public service is contacted, and no personal information is required. Results describe the rules entered into this prototype; they do not establish legal policy, service reliability, or real-world citizen impact. AI extraction is a proposal aid, not a source of authority. Verify every rule and ambiguity against an authorised source before using a model operationally.

This is a local prototype, not a production service. It has no account system, shared database, authenticated team storage, or public deployment configuration. Workflow authoring is through JSON; there is no visual drag-and-drop graph editor or PDF extraction.

## Project map

- `engine.js` — model validation, reachability solver, subset analysis and profile regression.
- `engine.test.js` — deterministic checks using Node's built-in test runner.
- `ai-provider.js` — optional Gemini structured-output client and draft validation.
- `app.js`, `index.html`, `styles.css` — browser UI and client interactions.
- `server.mjs` — loopback-only local server and AI API routes.
- `docs/` — architecture and benchmark method.
- `submission/` — prototype brief, three-minute demo script and slide outline.
