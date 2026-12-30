# Moodfirst

Pick the look before the code. Moodfirst is a skill for Claude Code, Codex, Cursor and other AI coding tools. It makes the AI research real websites, show you live previews to choose from, set up the stack you want, and remember every decision.

**[See the website](https://ganeshparajuli11.github.io/moodfirst/)**, or [try choosing a design](https://ganeshparajuli11.github.io/moodfirst/choose/board.html) and [open the finished example](https://ganeshparajuli11.github.io/moodfirst/perfume/).

![Three live previews for one perfume shop: a green glass bottle, an hour-by-hour scent chart, and seed packets](docs/images/board.png)

## How it goes

You say "make a website for my perfume brand". Then:

1. **Brief.** The AI asks who it is for and what you have, in one short exchange.
2. **Research.** It opens Awwwards, Dribbble, Pinterest and live competitors, and writes down what they all do and who breaks the habit.
3. **Choose.** You get three different directions as live pages on one board. Pick one or mix them, then choose the animation, from none to a scroll-driven product film with GSAP, and light or dark.
4. **Stack.** Next.js, or Express with React. It installs current versions of Tailwind CSS and shadcn/ui, and GSAP if you chose scroll animation. Accounts are your choice: none, Clerk or Better Auth.
5. **Build.** One section at a time, checked against the design you picked.

Come back tomorrow, or in another AI tool, and it reads where it stopped.

## Install

You need Node.js 22.20 or newer for this command:

```
npx skills add ganeshparajuli11/moodfirst
```

In Claude Code you can install it as a plugin instead, which also loads your project's design notes at the start of every session:

```
/plugin marketplace add ganeshparajuli11/moodfirst
/plugin install moodfirst@moodfirst
```

Then ask for a website. Research works best when your AI tool can use a browser.

## What it saves in your project

| File | What it holds |
| --- | --- |
| `design/state.json` | Every choice, who made it, the current phase and the next step |
| `design/log.md` | What was done, newest last |
| `design/references.md` | Sites it opened and what it learned |
| `DESIGN.md` | The design rules: colours, type, layout, motion, voice |
| `design/tokens.json` | The exact colours and fonts allowed |
| `AGENTS.md`, `CLAUDE.md` | A short note telling any AI tool to read the files above first |

## Keeping the design consistent

`moodfirst.mjs check` reads your code and lists every colour or font that isn't in the design, stock Tailwind colours, weak contrast between the text and background pairs you listed, and GSAP animation with no reduced-motion version. On a fresh shadcn app it reported 75 problems, because the default theme was still there.

A saved choice can't be replaced by accident: the script refuses until the AI passes `--change`, and it keeps the old value in the history.

## Limits

- Sites can block AI tools or ask for a login. The skill moves on and asks you for screenshots instead.
- The checker reads text. It can't tell whether a page looks good, so look at it yourself.
- An AI tool can still ignore instructions. The saved files make that easier to spot, not impossible.

## Example

[`examples/perfume`](examples/perfume) is a test run for a made-up brand, with its references, three directions, design notes and finished Next.js page. The first version was flat colour and drawn shapes. Then we asked for real photos and a more premium feel, so the design changed and the log says why. Photos are from Unsplash, credited on the page.

![Perfume page: a square bottle of yellow perfume in front of the words Low Sun](docs/images/perfume-hero.png)

## Why it works this way

[docs/why.md](docs/why.md) lists the complaints behind each part, with sources.

## Develop

`npm test` runs the tests. There are no dependencies.

MIT licence.
