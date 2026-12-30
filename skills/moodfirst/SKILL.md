---
name: moodfirst
description: Guides a website from idea to working code by researching real sites, letting the person pick the look and animation from live previews, setting up the stack, and saving every decision so the design stays consistent. Use when someone wants to design, build, redesign or restyle a website, landing page, shop or web app, asks for a site that doesn't look AI-made, or returns to a project that has design/state.json.
license: MIT
---

# Moodfirst

The person picks the look before you write the site. You do the research, show real choices, then build only what they chose, and leave notes so the next session carries on.

`MF` below means `node <this skill's folder>/scripts/moodfirst.mjs`, run from the project's root folder.

## Start here, every time

Run `MF status`.

- **It prints a phase:** read `design/log.md` and `DESIGN.md` if they exist, tell the person in one line where things stopped, and open the reference file for that phase.
- **It says there is no `design/state.json`:** for a new site, start with the brief. For an existing codebase, first read its styles and components, then run the brief with "keep what's there" as an option. For a small fix in a project that never used this skill, just make the fix.

| Phase | What happens | Read |
| --- | --- | --- |
| brief | Learn who it is for and what it must do | `references/brief.md` |
| research | Open real sites, note what the field always does and who breaks the habit | `references/research.md` |
| choose | Person picks direction, colours, type, animation and theme from live previews | `references/choose.md` |
| stack | Person picks Next.js or Express and optional accounts; you install current versions | `references/stack.md` |
| build | Build section by section, checking each against the design | `references/build.md`, and `references/motion.md` for animation |

Read only the file for the current phase. Finish a phase with `MF done <phase>`, which refuses if a choice or file is missing.

## What holds it together

- **The person chooses.** Put each choice to them with your recommendation, and wait. Use your question tool if you have one, otherwise a short numbered list. Save the answer with `MF pick`. If they say "you decide", decide, and save it with `--by agent` so it stays visible.
- **One or two questions at a time.** Skip any question the person has already answered.
- **Choices are fixed until the person changes them.** A saved choice needs their yes and `--change`. If a request clashes with the design, say which rule it breaks and ask whether this is a one-off or a new rule.
- **Say what you really saw.** A reference counts only if you opened it. If a site blocks you or wants a login, say so and move to another source.
- **References teach, they are not copied.** Take ideas such as pacing or how type is used. Make your own layout, words, images and code.
- **Save before you stop.** Run `MF log "what was done." --next "what comes next"` after every finished section, not only at the end, because a session can end without warning.
- **Match the size of the request.** Changing one button in a finished project needs `status`, the fix and `check`, not the five phases.
