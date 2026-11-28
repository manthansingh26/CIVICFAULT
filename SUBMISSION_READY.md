# BUILD 2036 · Submission readiness

**Challenge:** Digital Infrastructure  
**Project:** CIVICFAULT · Service resilience lab  
**GitHub:** [Private repository](https://github.com/manthansingh26/CIVICFAULT); public visibility remains unapproved.  
**Deployment:** None. The application is a local prototype; no public URL is claimed.

## Prototype brief

CIVICFAULT models whether a fictional public-service journey remains reachable when applicant conditions fail together. Reviewers can edit a dependency graph, enumerate synthetic profiles, inspect exact blocked paths and minimal failure sets, compare a hypothetical recovery route, and export reproducible evidence. Optional Gemini tool calling runs bounded application tools and records their actual outputs. AI proposals remain unapproved until a person reviews them. The demo uses synthetic data only and contacts no public-service system.

## Technology stack

Browser JavaScript, SVG and CSS; Node.js 20+ server; deterministic fixed-point solver; exhaustive synthetic profile enumeration; Node built-in test runner. Optional Gemini Interactions API function calling stays server-side and uses local tools for workflow validation, simulation, fault analysis, invariant checks, regression and evidence. No database or paid dependency is required for deterministic demonstration.

## Three-minute narration

**0:00–0:20** — “This is a fictional student grant model. Every applicant and rule is synthetic.” Open the landing page and launch the lab.

**0:20–0:45** — Run the guided demo's standard applicant; point to the reachable graph and explain the explicit AND/OR rule model.

**0:45–1:15** — Inject mobile and fallback failures. Show the blocked path and exact minimal failure set computed by the deterministic engine.

**1:15–1:45** — Inspect the assisted-review plus physical-ID candidate. Approve it for the simulation and show that the candidate only works when both factors exist.

**1:45–2:05** — Remove enrollment proof. Show that the mandatory invariant blocks completion even with the recovery route.

**2:05–2:35** — Open the fingerprint heatmap, compare baseline and candidate across the same 32 synthetic cases, and select a case to reproduce it.

**2:35–3:00** — Export evidence and explain that the benchmark measures this encoded model only. If a server key is configured, run the recorded Gemini tool investigation; otherwise show the explicitly labeled deterministic tool sequence.

## Verified benchmark

Regenerate with `npm run benchmark`. The benchmark enumerates all 32 profiles and reports computed baseline and candidate completion counts, newly reachable profiles, blocked cases, invariant violations, largest conditional completion gaps, combined-fault cases, minimal blocking examples, and elapsed local execution time. Record the command output with the submission so numbers always match the submitted model.

## Implementation status

- Deterministic AND/OR solver, validated graphical editor, JSON import/export, node property editor, drag/pan/zoom, and local workflow persistence.
- Synthetic profile selector and 32-case failure heatmap with one-click reproduction.
- Computed procedural resilience fingerprint; measurements are reported separately, with no invented score.
- Guided demonstration includes normal completion, fault injection, diagnosis, human approval, recovery, mandatory-proof check, regression and evidence export.
- Optional Gemini structured extraction and function-calling investigation; live path requires a valid server-side key and has not been live-verified.
- CI workflow, local deployment notes, deterministic tests and benchmark command.

## Known limitations

- Synthetic student-grant policy is illustrative and not institutionally validated.
- Gemini live calls depend on a configured key, quota and model availability; no live request is claimed unless the tool timeline records it.
- The visual editor is a local prototype; it has no collaborative editing, persistent database, authentication, PDF extraction, or production hosting adapter.
- No official BUILD 2036 slide template or final presentation deck was found in this workspace during this implementation pass. Editable slide content and diagrams are provided under `submission/` and `submission-assets/`.
- Public GitHub visibility and public deployment require the final audience/hosting decision. The private repository is pushed from a clean writable source copy because the workspace `.git` directory is empty and read-only.

## Checklist

- [x] Deterministic demo is runnable without credentials.
- [x] Synthetic-only data boundary and model limitations are visible.
- [x] `npm test` and `npm run benchmark` are reproducible.
- [x] Architecture, flow, design and deployment notes are included.
- [x] Re-verify the 448px browser layout, landing page, heatmap selection, and full guided walkthrough.
- [ ] Capture durable screenshots for the remaining desktop/tablet viewports; the browser screenshot API returned previews but did not provide a local export, and an evidence download wait stalled during QA.
- [ ] Configure and live-verify Gemini tool calls with an authorised key.
- [x] Create a private clean Git repository and push the reviewed source; public visibility remains unapproved.
- [ ] Confirm whether public visibility is intended before making source publicly accessible.
- [ ] Capture/verify the final presentation deck if the official template is supplied.
- [ ] Configure and verify an authorised public deployment if one is required.
