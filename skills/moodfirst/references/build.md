# Build

Goal: the site they chose, one section at a time, each finished before the next.

For every section:

1. Read `DESIGN.md`. Reuse a listed component before making a new one.
2. Write the real words first, then lay them out. Text on the page speaks to the visitor. Notes about how it was made, the brief or the tech stay out of it.
3. Give each section a job and a shape that suits it. If two sections in a row have the same shape, change one.
4. Build for a phone and a wide screen together, with keyboard focus, labels and alt text from the start.
5. Look at it: screenshots at 390px and 1280px, compared with the preview they picked. Check alignment, spacing, text overflow, the font that actually loaded, and the browser console.
6. Run `MF check` and the build. Fix the code, not the token list. Add a token only after the person agrees.
7. Add any new component to the Components list in `DESIGN.md`, then `MF log "..." --next "..."`.

Show the person the first screen before building the rest. It is the cheapest moment to change course.

When something looks wrong, name the exact problem ("the price sits 6px below the name") and fix that. Redoing the whole section usually trades one problem for two.

Mark anything not real, such as sample products, prices or drawings, in the log, and tell the person what to replace before launch.

## Changes later

- Change only what was asked for. If a fix needs to touch something else, say so first.
- "Make it pop" or "make it more modern" is a question. Offer two concrete readings and let them pick.
- A new look for one page that breaks `DESIGN.md` is a decision for the person: one-off, or a change to the design?

## Before calling it done

`MF check` is clean, the build passes, the page works with a keyboard, it is readable with reduced motion on, nothing scrolls sideways at 360px, and the title, description and share image are set. Then `MF done build`.
