# CIVICFAULT Final Production QA Checkpoint

Updated: 2026-11-29 (Asia/Kolkata)

## GitHub release

- Existing repository: https://github.com/manthansingh26/CIVICFAULT (public).
- Application fixes are in `f280c0b90d9d51827c5304955ae618e5667d243a`; release documentation was subsequently pushed to the same `main` branch. The remote main SHA was verified as `9621f8c4ad5b205eb4c648aa4cfcc93564fec0ae` before this final documentation refresh; repository and raw README return unauthenticated HTTP 200.
- No force-push, history rewrite, repository recreation, or source overwrite was performed.
- The server accepts only the exact configured production origin plus validated HTTP loopback development origins. External, malformed, and absent origins are rejected. Optional live AI endpoints have a process-wide 10-request/minute cap when Gemini is configured, plus existing payload, timeout, output, and tool-call limits. The visual editor imports `validateWorkflow` correctly.

## Automated checks and benchmark

- `npm test`: 2 test files passed, 0 failed.
- `npm run benchmark`: 32 profiles; baseline 4, candidate 7, newly reachable 3, newly blocked 0, invariant violations 0. Fingerprint: 2 independently recovered with mobile unavailable; 25 remain inaccessible.
- `node --check` passed for every root `*.js` and `*.mjs`; `git diff --check` passed before the source commit.
- Security scan checked 38 tracked files and 60 reachable historical blobs for high-confidence Gemini/API key, GitHub token, AWS access-key, and private-key patterns; no matches. `.gitignore` excludes `.env` and `.env.*` while retaining `.env.example`; the example has an empty Gemini key field. No secret values were printed.

## Public production verification

- Root app, landing page, `/api/status`, navigation, all guided-demo stages, visual editor JSON rendering, scenario selection, combined faults, blocked graph, minimal failure analysis, S-029, enrollment guard, regression, fingerprint/heatmap, JSON/CSV downloads, history, and methodology control were exercised in a real browser.
- Browser result after deployment: **43/43 assertions passed**, with 0 console errors, 0 failed requests, and 0 HTTP error responses.
- S-029: route off → blocked; reviewer and physical ID available; clicking the visible recovery switch → reachable; removing enrollment → blocked again.
- Regression: 4/32 baseline, 7/32 candidate, +3 newly reachable, 0 newly blocked, mandatory checks retained.
- Responsive viewports: desktop 1920×1080; mobile 390px wide. Neither page has horizontal overflow. The workflow diagram has an internal horizontal scroll area on mobile.
- Live API probes: `/api/status` HTTP 200 (`deterministic-demo`); exact production origin receives HTTP 200 on `/api/investigate` and `/api/extract`; external and absent origins receive HTTP 403 on both. `/api/extract` states live Gemini is unconfigured. No model execution is claimed.
- The public `/app.js` matches the current repository file byte-for-byte, SHA-256 `8c95e594c9bc9300bce614086741dac7c0dbcafa32f9471c5741d88ccde8fc30`.

## Render status without account signup

- `render.yaml`: Node web service, `plan: free`, `npm install`, `npm start`, `NODE_ENV=production`, `PORT=10000`, health check `/api/status`, and `CIVICFAULT_ALLOWED_ORIGINS=https://civicfault.onrender.com`.
- The server binds to `0.0.0.0` in production. Live health returns 200 and reports deterministic-demo mode. The origin and editor fixes are active on the public service.
- No Render signup or login was used. The public GitHub deployments API returned zero deployment records, and Render's unauthenticated responses do not expose the exact deployed Git SHA. Runtime behavior and the served application bundle are verified; exact Render build SHA and account-specific instance plan are not independently visible without account access. The repository Blueprint specifies Free, and no paid service or billing activation was used.
- Gemini live execution remains unverified; no credential is configured.

## Persistent evidence

- Workspace documents: `SUBMISSION_READY.md` and this file.
- Screenshots, diagrams, current benchmark: `/home/one-piece/CIVIC FAULT/submission-assets/`.
- Submission archive: `/home/one-piece/Downloads/CIVICFAULT_Submission_Assets.zip` (refreshing with the post-deployment screenshots and these documents).
- No presentation or PDF was generated for this QA.
