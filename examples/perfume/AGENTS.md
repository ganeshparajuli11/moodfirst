<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- moodfirst:start -->
## Design memory (moodfirst)

This project's look was chosen on purpose. Before any UI work:

1. Read `design/state.json` (choices, current phase, next step), the end of `design/log.md`, and `DESIGN.md` once it exists.
2. Use only the colours, fonts, radii and motion written in `DESIGN.md` and `design/tokens.json`. If something is missing, propose an addition and ask before using it.
3. Reuse existing components before making new ones. Change only what was asked for.
4. When you stop, update `design/log.md` and the `next` field in `design/state.json`.
<!-- moodfirst:end -->
