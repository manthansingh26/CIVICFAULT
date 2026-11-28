# Deployment notes

## Local demonstration

Use Node.js 20 or newer. `npm start` binds to `127.0.0.1` and serves the deterministic application on port 4173. Set `PORT` to another local port if 4173 is already occupied. No database, account, external model, or paid service is needed for the demo.

## Optional Gemini integration

For an authorised deployment, configure `GEMINI_API_KEY` and optionally `GEMINI_MODEL` in the host's server-side secret store. Do not put the key in `index.html`, client JavaScript, repository files, or browser storage. Restart the server after configuration. The `/api/status` response reports whether the key is configured; `/api/investigate` uses Gemini Interactions function calling and locally executes only the declared CIVICFAULT tools. Tool outputs and failures are returned in the timeline. Candidate rules remain a draft for human review.

## Hosting boundary

The checked-in server is intentionally loopback-only and is not a production internet listener. A public host needs an HTTPS reverse proxy or a hosting adapter with request-size limits, origin policy, rate limiting, secure secret injection, and operational logs. No public deployment has been configured or verified. The CI workflow runs the deterministic test suite and computed benchmark without secrets.
