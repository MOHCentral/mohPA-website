# Agent Guidelines (`MOHCentral/mohPA-website`)

## Public Repository
This repository is **PUBLIC** on GitHub. Treat every tracked file, test fixture, and commit message as world-readable:

- Keep secrets, tokens, personal paths, personal emails, and Cloudflare account IDs out of tracked files (`wrangler.jsonc`, `worker.js`, docs) and commit messages.
- Inspect `git status` and `git diff --cached` before committing. If a real secret is ever committed or pushed, rotate it immediately in addition to removing it.

## Security & Legacy Compatibility Invariants
- Keep `Strict-Transport-Security: max-age=31536000` **without** `includeSubDomains` across `worker.js`, `functions/_middleware.js`, and `public/_headers` so legacy 2004 MOHPA subdomains stay reachable over HTTP `:80`.
- Keep `Content-Disposition: attachment` on `/downloads/*` and avoid `server.host: true` in `vite.config.ts`.
