# CIVICFAULT

Crash-test a fictional public-service journey before a citizen faces a dead end. CIVICFAULT models explicit AND/OR prerequisites, injects combinations of synthetic access failures, reports blocked steps and minimal fault sets, and compares a proposed recovery route against the same reproducible cases.

**Public demo:** [https://civicfault.onrender.com/](https://civicfault.onrender.com/)

**GitHub:** [manthansingh26/CIVICFAULT](https://github.com/manthansingh26/CIVICFAULT)

**Deployment note (2026-11-29):** The production-origin and workflow-editor fixes are active on the Render URL. Live checks returned 200 for the exact production origin and 403 for external or absent origins; the served `app.js` matches the current repository file. Render's unauthenticated endpoints do not publish the full deployment commit SHA. Gemini is not configured; deterministic investigation is available without a key.

## Try the guided demonstration

1. Open the public demo and choose **Run guided demo**.
2. Continue through the nine steps: baseline, injected fault, investigation, candidate proposal, human approval, recovery, invariant check, regression comparison, and evidence.
3. In **Synthetic citizens**, select **S-029 · 3/5 conditions available**. With the candidate route off, completion is blocked. Turn on **Assisted identity review** to see the approved hypothetical route recover the same profile; reviewer and physical ID must be available.
4. Turn off **Enrollment proof** to confirm that the mandatory invariant still blocks completion. Restore it to reproduce the successful candidate result.

The model uses fictional rules and synthetic profiles. It does not contact public services or represent real applicants.

## Verified benchmark

`npm run benchmark` exhaustively evaluates the same 32 combinations of five conditions. The verified result is **4/32 baseline completions**, **7/32 candidate completions**, **3 newly reachable**, **0 newly blocked**, and **0 invariant violations**. These figures describe only the bundled synthetic model.

## Run locally

Requires Node.js 20 or newer. Deterministic mode has no package dependencies and needs no API key.

```sh
npm test
npm run benchmark
npm start
```

Open <http://localhost:4173>. The workspace includes the SVG workflow editor, scenario simulator, blocked dependency graph, minimal-failure analysis, resilience fingerprint, 32-case heatmap, recovery sandbox, regression comparison, browser-local run history, and JSON/CSV evidence export. The workflow editor and saved history are local to the browser and are not collaborative.

## Public deployment

The public demo is hosted at the Render URL above by a Node web service configured in `render.yaml` for the **Free** instance plan. It runs `npm install` and `npm start`, listens on Render's `PORT` at `0.0.0.0`, and reports health at `/api/status`. The deterministic demo works without credentials. Render Free services can sleep after inactivity and may take time to wake.

The server accepts browser API requests only from exact origins listed in `CIVICFAULT_ALLOWED_ORIGINS`, plus validated HTTP loopback origins for local development. The Render Blueprint sets the production origin to `https://civicfault.onrender.com`.

## Optional Gemini mode

Live AI is optional and is not verified unless a real credential is configured and a successful request is tested. To enable it, set `GEMINI_API_KEY` only in the server's private environment settings; never commit it or put it in browser code. `GEMINI_MODEL` optionally selects a supported model. With no key, requirement extraction is skipped and investigation runs the deterministic tool demonstration without making a model call. Live-AI requests are bounded by input size, provider timeouts/output limits, tool-call limits, and a process-wide request cap.

## Model limits and responsible use

All bundled policy and profiles are fictional. Results do not establish legal policy, service reliability, or real-world citizen impact. AI output is a proposal, not authority; an analyst must review it. The prototype has no account system, shared database, authenticated team storage, or server-persisted run history. Live Gemini execution remains unverified unless configured and successfully tested.

## Project map

- `engine.js`, `benchmark.mjs` — deterministic solver, generated profiles, regression and fingerprint calculations.
- `engine.test.js`, `release.test.js` — solver, release-boundary, origin and API tests.
- `server.mjs` — public-file server, health route, origin gate and optional server-side AI endpoints.
- `ai-provider.js`, `agent-tools.js` — optional Gemini draft extraction and bounded tool investigation.
- `app.js`, `index.html`, `styles.css` — simulation, workflow editor, recovery and evidence interactions.
- `landing.html`, `landing.css`, `landing.js` — landing page and computed benchmark figures.
- `render.yaml` — free-tier Render web service configuration.
- `docs/`, `submission/`, `submission-assets/` — architecture, benchmark method and submission material.
