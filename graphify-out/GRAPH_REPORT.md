# Graph Report - CIVIC FAULT  (2026-11-28)

## Corpus Check
- 18 files · ~8,842 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .example 1)

## Summary
- 150 nodes · 267 edges · 13 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- engine.js
- package.json
- benchmark.mjs
- app.js
- renderWorkflowEditor
- Design System: CIVICFAULT
- BUILD 2036 · Submission readiness
- CIVICFAULT
- BUILD 2036 submission materials
- CIVICFAULT architecture
- Deployment notes
- Deterministic benchmark
- CIVICFAULT delivery ledger

## God Nodes (most connected - your core abstractions)
1. `simulate()` - 12 edges
2. `renderWorkflowEditor()` - 11 edges
3. `scenarios()` - 11 edges
4. `regression()` - 11 edges
5. `executeInvestigationTool()` - 10 edges
6. `setupWorkflowEditor()` - 9 edges
7. `resilienceFingerprint()` - 9 edges
8. `validateWorkflow()` - 8 edges
9. `validateInvariantPreservation()` - 8 edges
10. `findMinimalFailure()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `renderFingerprint()` --calls--> `resilienceFingerprint()`  [EXTRACTED]
  app.js → engine.js
- `setupScenarioPicker()` --calls--> `scenarios()`  [EXTRACTED]
  app.js → engine.js
- `renderResult()` --calls--> `findMinimalFailure()`  [EXTRACTED]
  app.js → engine.js
- `renderResult()` --calls--> `regression()`  [EXTRACTED]
  app.js → engine.js
- `run()` --calls--> `simulate()`  [EXTRACTED]
  app.js → engine.js

## Import Cycles
- None detected.

## Communities (13 total, 0 thin omitted)

### Community 0 - "engine.js"
Cohesion: 0.25
Nodes (17): executeInvestigationTool(), geminiInteraction(), investigationTools, runInvestigation(), scenarioById(), blockedProfile, findMinimalFailure(), normalProfile (+9 more)

### Community 1 - "package.json"
Cohesion: 0.22
Nodes (8): name, private, scripts, benchmark, start, test, type, version

### Community 2 - "benchmark.mjs"
Cohesion: 0.12
Nodes (11): allowedConditions, extractRequirements(), validateExtractionDraft(), elapsedMs, fingerprint, json, report, results (+3 more)

### Community 3 - "app.js"
Cohesion: 0.10
Nodes (35): advanceGuidedDemo(), analyzeSource(), appendTimeline(), approveDemoRecovery(), approveDraft(), computed, demoSteps, download() (+27 more)

### Community 4 - "renderWorkflowEditor"
Cohesion: 0.36
Nodes (11): addEditorDependency(), addEditorNode(), commitNodeProperty(), editorPositions(), loadJsonIntoGraph(), populateNodeInspector(), renderWorkflowEditor(), selectEditorNode() (+3 more)

### Community 5 - "Design System: CIVICFAULT"
Cohesion: 0.22
Nodes (8): 1. Visual Theme & Atmosphere, 2. Color Palette & Roles, 3. Typography Rules, 4. Component Stylings, 5. Layout Principles, 6. Motion & Interaction, 7. Anti-Patterns (Banned), Design System: CIVICFAULT

### Community 6 - "BUILD 2036 · Submission readiness"
Cohesion: 0.22
Nodes (8): BUILD 2036 · Submission readiness, Checklist, Implementation status, Known limitations, Prototype brief, Technology stack, Three-minute narration, Verified benchmark

### Community 7 - "CIVICFAULT"
Cohesion: 0.29
Nodes (6): CIVICFAULT, Model limits and responsible use, Optional AI extraction, Project map, Run locally, What the prototype supports

### Community 8 - "BUILD 2036 submission materials"
Cohesion: 0.29
Nodes (6): BUILD 2036 submission materials, Prototype brief, Slide-by-slide update, Submission checklist, Technology stack, Three-minute demo script

### Community 9 - "CIVICFAULT architecture"
Cohesion: 0.33
Nodes (5): CIVICFAULT architecture, Current limitations, Data flow, Runtime, Trust boundaries

### Community 10 - "Deployment notes"
Cohesion: 0.40
Nodes (4): Deployment notes, Hosting boundary, Local demonstration, Optional Gemini integration

### Community 11 - "Deterministic benchmark"
Cohesion: 0.50
Nodes (3): Deterministic benchmark, Interpretation, Method

### Community 12 - "CIVICFAULT delivery ledger"
Cohesion: 0.50
Nodes (3): CIVICFAULT delivery ledger, Completed, Remaining / environment-dependent

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `regression()` connect `engine.js` to `benchmark.mjs`, `app.js`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `benchmark.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.11695906432748537 - nodes in this community are weakly interconnected._
- **Why does `scenarios()` connect `engine.js` to `app.js`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1021021021021021 - nodes in this community are weakly interconnected._
- **Why does `resilienceFingerprint()` connect `engine.js` to `benchmark.mjs`, `app.js`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._