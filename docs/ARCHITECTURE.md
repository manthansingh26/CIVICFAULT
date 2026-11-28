# CIVICFAULT architecture

## Runtime

The current prototype is a browser application served by a small Node HTTP process. `engine.js` owns workflow validation, deterministic reachability, scenario enumeration, failure isolation, and regression comparison. `app.js` owns browser interactions, local persistence, review controls, and evidence export. `ai-provider.js` owns the optional Gemini request and validation of its structured response. `agent-tools.js` exposes the bounded local tool set to optional Gemini function calling. `server.mjs` keeps the provider key on the server and exposes `/api/status`, `/api/extract`, and `/api/investigate`.

## Data flow

1. A human selects or edits a fictional workflow and synthetic profile.
2. The engine validates the workflow and computes the least fixed point of reachable prerequisites.
3. Failure analysis enumerates subsets of currently unavailable conditions up to a configured bound.
4. A proposed candidate route is simulated separately against the same scenario set.
5. Runs are saved in browser local storage and exported as JSON or CSV.
6. Optional AI extraction produces a draft only. The analyst reviews it and explicitly approves before the workflow changes.

## Trust boundaries

The Gemini key is read from the server environment and is never returned by `/api/status`. Input length and model name are bounded. Provider requests time out. Source instructions are framed as untrusted text. Output must be JSON and pass node/rule validation. Workflow edits remain client-side and must pass deterministic validation. Demo mode never claims a model call occurred.

## Current limitations

There is no database, account system, server-side workflow storage, graph editing canvas, provider rate limiter, or production deployment configuration. Browser local storage is not a multi-user evidence store. The prototype uses fictional rules and synthetic conditions only.
