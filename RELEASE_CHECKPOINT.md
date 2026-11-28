# CIVICFAULT Final Production QA Checkpoint

Updated: 2026-11-29 (Asia/Kolkata)

## GitHub release

- Existing repository: https://github.com/manthansingh26/CIVICFAULT (public).
- Push target: existing `main`; no force push, repository recreation or history rewrite.
- Application-fix commit `f280c0b90d9d51827c5304955ae618e5667d243a` was pushed to `main`; subsequent release-status documentation was also pushed. The repository and raw README were verified unauthenticated (HTTP 200).
- Release commit `f280c0b` changes only `server.mjs`, `release.test.js`, `render.yaml`, `app.js`, and `README.md`.
- Production fix: allow exact configured `https://civicfault.onrender.com` and HTTP loopback development origins; reject absent, malformed and external origins. When Gemini is configured, both AI endpoints share a process-wide 10 requests/minute cap, in addition to existing body/time/output/tool limits. The workflow editor now imports `validateWorkflow`.

## Automated checks and benchmark

- `npm test`: 2 test files passed, 0 failed.
- `npm run benchmark`: 32 profiles; baseline 4, candidate 7, newly reachable 3, newly blocked 0, invariant violations 0. Fingerprint: 2 independently recovered with mobile unavailable; 25 remain inaccessible.
- `node --check` passed for every root `*.js` and `*.mjs`; `git diff --check` passed before commit.
- Security scan checked 38 tracked files and 60 reachable historical blobs for high-confidence Gemini/API key, GitHub token, AWS access-key and private-key patterns; no matches. `.gitignore` excludes `.env` and `.env.*` while retaining `.env.example`; the example has an empty Gemini key field. No secret values were printed.

## Public browser audit

- Root app, landing page, `/api/status`, navigation, all nine guided-demo steps, scenario selection, combined faults, blocked graph, minimal failure analysis, S-029, mandatory enrollment, regression, fingerprint/heatmap, JSON/CSV downloads, history and methodology control were exercised.
- S-029 on the live UI: candidate route off → blocked; reviewer and physical ID available; clicking the visible recovery switch → reachable; removing enrollment → blocked again.
- Benchmark displayed 4/32 baseline, 7/32 candidate, +3 newly reachable, 0 newly blocked, mandatory checks retained.
- At 390px, landing and workspace had no document-level horizontal overflow. The graph panel itself has a horizontal scroll area; offscreen diagram nodes require horizontal swiping.
- Browser run: 38 of 43 assertions passed. The five failing assertions correspond to two root defects still present in the active Render deployment: production-origin `/api/investigate` returns 403, and the editor reports `validateWorkflow is not defined`. The API 403 also generated one console error and one failed HTTP-response assertion. Both code fixes are in the pushed commit, but have not been verified on the public deployment.
- Genuine current-production screenshots are saved in `submission-assets/`; see `SUBMISSION_READY.md`. They document the prior deployed build and do not prove the pending fixes.

## Render

- `/tmp/civicfault-github/render.yaml`: Node web service, `plan: free`, `npm install`, `npm start`, `NODE_ENV=production`, `PORT=10000`, `healthCheckPath: /api/status`, exact origin setting `CIVICFAULT_ALLOWED_ORIGINS=https://civicfault.onrender.com`.
- Server production binding uses `0.0.0.0`; status health route returns 200 and reports deterministic-demo mode.
- The service is public at https://civicfault.onrender.com, but production probes after the push still return the previous 403 response. Do not mark deployment of `f280c0b` complete yet.
- The Render dashboard showed its sign-in page. Account authentication is the blocker to inspecting or triggering a manual deploy. Required action: sign in to Render, open the existing `civicfault` service, select **Manual Deploy → Deploy latest commit**, verify the selected `main` commit contains `f280c0b90d9d51827c5304955ae618e5667d243a`, and keep the plan Free with no billing activation. Then rerun public origin, editor, S-029 and browser checks.
- Gemini live requests remain unverified; no credential is configured.

## Persistent evidence

- Workspace docs: `SUBMISSION_READY.md`, this file.
- Screenshot/diagram/benchmark directory: `/home/one-piece/CIVIC FAULT/submission-assets/`.
- Submission archive: `/home/one-piece/Downloads/CIVICFAULT_Submission_Assets.zip`.
- Archive verification: 34 unique entries; ZIP CRC test passed; all 15 latest-live additions are present.
- No presentation or PDF was generated for this QA.
