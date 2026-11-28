# CIVICFAULT Release Checkpoint

## Preserved release work
- Canonical working checkout: `/tmp/civicfault-github`, branch `main`, remote `origin` points to `https://github.com/manthansingh26/CIVICFAULT.git`.
- Last known committed base: `c36c4b295921650fd9d88a5f601a02355a5b5b56`.
- Persistent backup: `/home/one-piece/CIVIC FAULT/release-backup-20261129/`; original workspace untouched.
- Release changes include server static-file allowlist, malformed input guards, API key header handling, UI history/export fixes, regression tests, benchmark output and production host binding for deployment.

## Verification evidence
- `npm test`: 2 test files passed.
- `npm run benchmark`: 32 profiles, baseline 4, candidate 7, newly reachable 3, newly blocked 0, invariant violations 0.
- Browser verified S-029 blocked then reachable after visible recovery toggle; mandatory identity/enrollment stayed enforced.
- Submission archive at `/home/one-piece/Downloads/CIVICFAULT_Submission_Assets.zip`; prior integrity check passed with 19 entries.

## Security/release status
- `.gitignore` excludes `.env` and `.env.*`, while allowing `.env.example`; the example contains blank credentials.
- Historical blob scan found no credential-like patterns apart from the benign example config path.
- Repository remains private; do not change visibility until user approves.
- Render free-tier config prepared. Public deployment and its URL are not yet verified; hosting account authorization/connection may be needed.
- Gemini live path remains unverified; no key configured.

## Next
- Review staged paths, exclude existing presentation artifacts, run final tests and secret audit, commit and push, verify remote SHA.
- Report exact user actions for repository visibility and Render account linkage.
