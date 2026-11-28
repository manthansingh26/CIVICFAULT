# CIVICFAULT — BUILD 2036 submission status

**Project:** CIVICFAULT
**Challenge:** Digital Infrastructure
**GitHub:** https://github.com/manthansingh26/CIVICFAULT (currently private; prepare it for public access, then obtain owner approval before changing visibility).
**Deployment:** Not deployed. `render.yaml` prepares a free Render Node web service. Connect the existing GitHub repository in Render and deploy the `main` branch; do not add a Gemini key for deterministic demo mode. No deployment URL is claimed.

## Prototype brief

CIVICFAULT is a deterministic test lab for fictional public-service workflows. It models explicit AND/OR prerequisites, enumerates 32 synthetic applicant profiles, identifies blocked steps and minimal fault sets, and compares an analyst-reviewed hypothetical recovery route against the same cases. The editor validates workflow definitions; results and run history can be exported as JSON or CSV. The benchmark reports 4/32 baseline completions and 7/32 with the candidate route: 3 newly reachable, none newly blocked, and no reported invariant violations. All data and policy are synthetic. It does not connect to public services or measure real applicants.

## Technology stack

Browser JavaScript ES modules, HTML, CSS and SVG; Node.js native HTTP server; deterministic fixed-point AND/OR reachability solver; exhaustive enumeration of five boolean conditions (32 profiles); Node built-in test runner. Optional Gemini server integration supports structured requirement extraction and bounded local tool calling. API credentials are read server-side only. Live Gemini execution is unverified because no credential is configured. The deterministic demonstration requires no API key or external service.

## Verified behavior and benchmark

Latest observed benchmark: 32 profiles, 4 baseline completions, 7 candidate completions, 3 newly reachable, 0 newly blocked, 0 invariant violations. Browser verified S-029 is blocked with the candidate route disabled and reachable with the candidate route enabled. The profile has reviewer and physical ID available; identity and enrollment remain required. These counts describe the encoded synthetic model only.

## Three-minute demo

**0:00–0:20** Open the landing page, choose “Run the fictional grant demo,” and state that the rules and profiles are synthetic.

**0:20–0:45** In Command centre, point to the 32 profiles and 4/32 baseline completions. Open Workflow model and show the AND/OR dependencies and required identity/enrollment invariants; close without editing.

**0:45–1:15** Open Synthetic citizens, select S-029, and run simulation. Show “Service unreachable,” active faults (registered mobile and network), and the exact minimal fault set.

**1:15–1:45** In Recovery sandbox, turn on “Assisted identity review” using the visible switch. The same S-029 profile reruns and becomes reachable because reviewer and physical ID are available. Point out identity and enrollment remain mandatory.

**1:45–2:20** Run regression comparison. Show 4/32 baseline, 7/32 candidate, +3 newly reachable, 0 newly blocked, and mandatory checks retained.

**2:20–2:40** Show the resilience fingerprint as a descriptive summary of these synthetic profiles, not a real-world rating.

**2:40–3:00** Export evidence JSON or runs CSV and close with limitations: fictional workflow, synthetic cases, no public-service integration, and no live Gemini request claimed.

## AI status and limits

The deterministic workflow, recovery, comparison, local history, and exports work without credentials. Optional Gemini extraction and investigation require a server-side `GEMINI_API_KEY`; no key is configured, so live model calls are unverified. Proposals require analyst review and approval before the separate candidate route is applied. Rules have not been validated by a service owner. No authentication, shared database, or collaboration is implemented.

## Assets

Submission archive: `/home/one-piece/Downloads/CIVICFAULT_Submission_Assets.zip` (19 entries before final release; contains screenshots, benchmark, diagrams and project references).

## Final checklist

- [x] Deterministic benchmark and S-029 recovery verified locally.
- [x] Automated tests passed (2 test files); benchmark rerun.
- [x] Optional AI is disclosed as unverified without credentials.
- [x] Free-tier Render configuration prepared; deployment not yet verified.
- [ ] Push final release commit and verify remote SHA.
- [ ] Obtain owner approval, then make the repository public.
- [ ] Connect the repository to Render, deploy, and verify the public URL.
- [ ] Record and upload the demo; no video URL is currently available.
