# BUILD 2036 submission materials

## Prototype brief

CIVICFAULT tests whether people can complete a digital public-service journey when procedural prerequisites fail together. Engineers define explicit AND/OR rules, select synthetic citizen conditions, and run a deterministic reachability analysis. The fictional student-grant demo reproduces a mobile-verification dead end, isolates a small fault set, and compares an independent assisted-review candidate against the same scenario set. Optional AI extraction creates a structured draft for human review; the deterministic engine remains authoritative. The prototype uses synthetic data only and does not connect to government systems.

## Technology stack

Browser-first JavaScript and CSS with a small Node.js HTTP server. The local engine validates workflow graphs, computes prerequisite reachability, enumerates 32 synthetic profiles, isolates minimal failure sets, checks candidate regressions, and exports evidence as JSON/CSV. Optional Gemini structured-output extraction runs server-side when a key is configured. No database or paid dependency is required for the deterministic demo.

## Three-minute demo script

**0:00–0:20** — Introduce the fictional student-grant workflow and explain that every profile and requirement is synthetic.

**0:20–0:45** — Run the standard applicant; show the reached path and completion evidence.

**0:45–1:15** — Select the profile with mobile and fallback verification unavailable. Run the baseline and inspect blocked nodes, missing prerequisites, and the computed fault set.

**1:15–1:45** — Enable the candidate route, make reviewer and physical-ID conditions available, and rerun. State clearly that the route is hypothetical and requires analyst approval.

**1:45–2:15** — Remove enrollment proof and show that even the candidate cannot complete without the mandatory invariant.

**2:15–2:40** — Run the same 32-profile regression comparison and review newly reachable cases and invariant results.

**2:40–3:00** — Export the evidence JSON. Disclose that live AI requires a server key and production use requires validated rules, security review, and institutional approval.

## Slide-by-slide update

1. Problem: an online service may still leave a procedure unreachable.
2. Prototype: fictional student grant and synthetic profile.
3. Method: explicit AND/OR rules, combined fault injection, deterministic reachability.
4. Evidence: 32 generated profiles and reproducible comparisons; cite current benchmark output only.
5. Recovery: independent candidate route, analyst approval, preserved enrollment requirement.
6. Architecture: browser client, deterministic engine, optional server-side AI draft extraction.
7. Responsible use: no real citizen data or live service connections; model limitations.
8. Roadmap: editable graph, PDF extraction, durable storage, authorised pilots, deployment.

## Submission checklist

- [x] Runnable deterministic demo and local instructions.
- [x] Documented limitations and responsible-use boundary.
- [x] Reproducible unit tests and benchmark command.
- [x] Architecture and process diagrams.
- [ ] Verify live AI with an available key.
- [ ] Capture actual application screenshots at submission viewports.
- [ ] Confirm a public repository and deployment target with the team before publication.
