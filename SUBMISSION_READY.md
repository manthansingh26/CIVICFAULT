# CIVICFAULT — BUILD 2036 submission status

**Project:** CIVICFAULT
**Challenge:** Digital Infrastructure
**GitHub:** [manthansingh26/CIVICFAULT](https://github.com/manthansingh26/CIVICFAULT) — public and readable without authentication. Application fix commit: `f280c0b90d9d51827c5304955ae618e5667d243a`.
**Live demo:** [https://civicfault.onrender.com/](https://civicfault.onrender.com/) — public production checks pass in deterministic mode.
**Hosting configuration:** Render Blueprint specifies one Node web service on the Free plan; no paid resources are configured.

## Prototype brief

CIVICFAULT is a deterministic test lab for fictional public-service workflows. It models explicit AND/OR prerequisites, enumerates 32 synthetic applicant profiles, identifies blocked steps and minimal fault sets, and compares an analyst-reviewed hypothetical recovery route against the same cases. The visual editor validates workflow definitions; results and browser-local history export as JSON or CSV. The benchmark reports 4/32 baseline completions and 7/32 with the candidate route: 3 newly reachable, none newly blocked, and no invariant violations. All rules and profiles are synthetic. The application does not connect to public services or measure real applicants.

## Technology stack

Browser JavaScript ES modules, HTML, CSS and SVG; Node.js native HTTP server; deterministic fixed-point AND/OR reachability solver; exhaustive evaluation of five boolean conditions (32 profiles); Node built-in test runner. Optional Gemini integration runs server-side for structured requirement extraction and bounded tool calling. Credentials are read only from server environment variables. Live Gemini execution is unverified because no key is configured. The deterministic demonstration needs no API key or external service.

## Verified benchmark

`npm test`: 2 test files passed, 0 failed. `npm run benchmark`: 32 profiles, 4 baseline completions, 7 candidate completions, 3 newly reachable, 0 newly blocked, 0 invariant violations. The most disruptive pair is mobile + network unavailable (8/8 blocked); 25 profiles remain inaccessible with the candidate route. JavaScript syntax checks pass.

## Live production QA

The public browser run passed **43/43 checks** at 1920×1080 and 390px mobile width. It exercised root and landing pages, navigation, all nine guided-demo stages, visual workflow editor JSON rendering, scenario selection, combined fault injection, blocked dependency graph, minimal failure analysis, recovery sandbox, regression comparison, resilience fingerprint, heatmap, JSON and CSV exports, browser-local history, and the method/limitations control. No console errors, failed requests, or HTTP error responses were observed.

Live API probes: `/api/status` returns HTTP 200 and `deterministic-demo`; `/api/investigate` and `/api/extract` accept the exact production origin. External and absent origins return HTTP 403 for both routes. Extraction explicitly reports that live AI is unconfigured; no model request is claimed. The served `/app.js` is byte-for-byte identical to the current repository file (SHA-256 `8c95e594c9bc9300bce614086741dac7c0dbcafa32f9471c5741d88ccde8fc30`).

S-029 was blocked with the recovery route off, then reachable after clicking the visible route switch. Reviewer, physical ID, identity, and enrollment conditions were retained. Removing enrollment blocked the same profile again. The live comparison showed 4/32 baseline, 7/32 candidate, +3 newly reachable, 0 newly blocked, and mandatory checks retained. At 390px the document has no horizontal overflow; the workflow diagram itself scrolls horizontally within its panel.

## Three-minute demonstration script

**0:00–0:20** Open `https://civicfault.onrender.com/landing.html`, choose **Run the fictional grant demo**, and state that the rules and profiles are synthetic.

**0:20–0:45** In the workspace, point to 32 profiles and 4/32 baseline completions. Open **Workflow model**, add a step, and select **Render JSON changes** to show the rendered visual graph. Point out the AND/OR dependencies and mandatory identity/enrollment rules.

**0:45–1:15** Open **Synthetic citizens**, select **S-029 · 3/5 conditions available**, leave **Assisted identity review** off, and run the simulation. Show that completion is blocked and inspect the minimal fault set.

**1:15–1:45** Click the visible **Assisted identity review** switch. The same S-029 becomes reachable because reviewer and physical ID are available. Remove **Enrollment proof** to show that the mandatory condition blocks completion, then restore it.

**1:45–2:20** Run **Regression comparison**. Show 4/32 baseline, 7/32 candidate, +3 newly reachable, 0 newly blocked, and mandatory checks retained.

**2:20–2:40** Show the resilience fingerprint as a descriptive summary of synthetic cases, not a real-world rating.

**2:40–3:00** Export JSON evidence or CSV history. State that the deterministic demo is verified; Gemini live execution is not configured or claimed.

## Deployment and verification limits

The production fixes are active and verified by public behavior. The app returns 200 for the configured production origin while rejecting external and absent origins, and the workflow editor renders JSON into the visual graph. No Render signup or account login was used. Render's unauthenticated endpoints do not publish the deployed Git SHA; the public GitHub deployments API currently has no deployment records, so the exact internal Render build SHA cannot be independently attested from public metadata. The application bundle matches the current repository file. The checked-in `render.yaml` selects `plan: free`; the account-specific plan display is not public. No paid service or billing activation was used.

## AI status and limitations

Deterministic simulation, recovery, comparison, browser-local history and exports need no credentials. `.env.example` leaves `GEMINI_API_KEY` empty. Live Gemini requests remain unverified. Candidate routes are hypothetical and require human review; rules have not been validated by a service owner. There is no account system, shared database, collaborative editing or server-persisted history. The mobile workflow graph requires horizontal swiping inside its panel.

## Submission assets

Persistent directory: `/home/one-piece/CIVIC FAULT/submission-assets/`
Archive: `/home/one-piece/Downloads/CIVICFAULT_Submission_Assets.zip` — 34 entries, CRC verified.
Post-deployment captures: `S029-before-blocked-live-1920x1080.png`, `S029-after-recovery-live-1920x1080.png`, `LIVE-regression-comparison-desktop-1920x1080.png`, `LIVE-landing-mobile-390x844.png`, `LIVE-S029-recovery-mobile-390x844.png`, and `LIVE-regression-mobile-390x844.png`.
