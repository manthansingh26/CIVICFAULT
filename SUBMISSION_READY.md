# CIVICFAULT — BUILD 2036 submission status

**Project:** CIVICFAULT
**Challenge:** Digital Infrastructure
**GitHub:** [manthansingh26/CIVICFAULT](https://github.com/manthansingh26/CIVICFAULT) — public. The application-fix commit `f280c0b90d9d51827c5304955ae618e5667d243a` is pushed to `main`; the repository and raw README are accessible without authentication.
**Public URL:** [https://civicfault.onrender.com/](https://civicfault.onrender.com/) — responds, but Render is still serving the prior build (`e4a6f7aa74228f401eed0832c1e93af06e493bb5`). The production fixes in `f280c0b` have not yet reached the public service.
**Deployment plan:** Render Blueprint is configured for a Free Node web service. Do not enable paid services or billing.

## Prototype brief

CIVICFAULT is a deterministic test lab for fictional public-service workflows. It models explicit AND/OR prerequisites, enumerates 32 synthetic applicant profiles, identifies blocked steps and minimal fault sets, and compares an analyst-reviewed hypothetical recovery route against the same cases. The visual editor validates workflow definitions; results and local run history export as JSON or CSV. The benchmark reports 4/32 baseline completions and 7/32 with the candidate route: 3 newly reachable, none newly blocked, and no invariant violations. All rules and profiles are synthetic. It does not connect to public services or measure real applicants.

## Technology stack

Browser JavaScript ES modules, HTML, CSS and SVG; Node.js native HTTP server; fixed-point AND/OR reachability solver; exhaustive evaluation of five boolean conditions (32 profiles); Node built-in test runner. Optional Gemini integration runs server-side for structured requirement extraction and bounded tool calling. Credentials stay in server environment variables. Live Gemini execution is unverified because no key is configured. The deterministic demonstration needs no API key or external service.

## Verified benchmark and current production results

`npm test`: both test files pass. `npm run benchmark`: 32 profiles, 4 baseline completions, 7 candidate completions, 3 newly reachable, 0 newly blocked, 0 invariant violations. JavaScript syntax checks pass.

Public browser QA exercised the landing page, app navigation, all nine guided-demo stages, combined fault scenario, dependency graph and minimal-failure analysis, S-029 recovery, enrollment guard, regression comparison, fingerprint and heatmap, JSON/CSV exports, local history, and 390px mobile views. S-029 was blocked before recovery and reachable after clicking the visible route switch; reviewer, physical ID and enrollment were present. Removing enrollment blocked completion. The 390px document had no horizontal overflow.

**Two production defects remain until Render activates the pushed fix:** same-origin `/api/investigate` returns 403, and workflow-editor JSON rendering reports `validateWorkflow is not defined`. These caused the browser's single 403 console/network error. The production fix and regression tests are pushed in `f280c0b90d9d51827c5304955ae618e5667d243a`; the public endpoint has not yet demonstrated the fix. Live AI is not configured or claimed.

## Three-minute demonstration script

**0:00–0:20** Open the landing page at `https://civicfault.onrender.com/landing.html`. Choose **Run the fictional grant demo** and explain that the model and profiles are synthetic.

**0:20–0:45** In the workspace, point to 32 profiles and 4/32 baseline completions. Open **Workflow model** to show AND/OR prerequisites and mandatory identity/enrollment rules. The public editor currently has a JSON-rendering bug until its pending deployment is active; use the diagram as displayed and do not claim JSON rendering passed.

**0:45–1:15** Choose **Synthetic citizens**, select **S-029 · 3/5 conditions available**, leave **Assisted identity review** off, and run the simulation. Show the blocked status and minimal fault set.

**1:15–1:45** Click the visible **Assisted identity review** switch. The same S-029 profile becomes reachable because reviewer and physical ID are available. Show that enrollment remains mandatory.

**1:45–2:20** Run **Regression comparison**. Show 4/32 baseline, 7/32 candidate, +3 newly reachable, 0 newly blocked, and mandatory checks retained.

**2:20–2:40** Show the resilience fingerprint as a descriptive summary of synthetic cases, not a real-world rating.

**2:40–3:00** Export JSON evidence or CSV history. State that the deployed AI endpoint is not release-verified yet; Gemini has no configured key. Results describe only this fictional model.

## Render deployment action needed

The Render dashboard currently requires account sign-in, and the live API still identifies the previous server behavior. Sign into the Render account, open the existing `civicfault` service, choose **Manual Deploy → Deploy latest commit**, verify the selected `main` commit contains application fix `f280c0b90d9d51827c5304955ae618e5667d243a`, and keep the instance on **Free**. Do not activate billing or select a paid plan. After Render reports **Live**, verify `/api/status`, a production-origin API request returning 200, an external-origin request returning 403, and repeat the editor and browser checks before treating the release as complete.

## AI status and limitations

The deterministic solver, recovery route, comparison, local history and exports need no credentials. `GEMINI_API_KEY` is empty in `.env.example` and no live key is configured. The optional Gemini path remains unverified. Proposals require human review; rules have not been validated by a service owner. There is no account system, shared database, collaborative editing or server-persisted history. At 390px the workflow graph is horizontally scrollable within its panel; the whole page itself does not overflow horizontally.

## Submission assets

Persistent directory: `/home/one-piece/CIVIC FAULT/submission-assets/`
Archive: `/home/one-piece/Downloads/CIVICFAULT_Submission_Assets.zip`

The archive contains the existing 19 submission entries plus 15 final-live additions (10 browser screenshots, current README and status documents, benchmark JSON, and `render.yaml`). Integrity verification passed with 34 unique entries and a successful CRC test.
Latest live screenshots include `S029-before-blocked-live-1920x1080.png`, `S029-after-recovery-live-1920x1080.png`, `LIVE-regression-comparison-desktop-1920x1080.png`, `LIVE-landing-mobile-390x844.png`, `LIVE-S029-recovery-mobile-390x844.png`, and `LIVE-regression-mobile-390x844.png`. These are genuine captures of the currently deployed public UI; the screenshots do not prove the pending API/editor fixes.
