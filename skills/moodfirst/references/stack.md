# Stack

Goal: a working, empty app on current versions, with the chosen colours and fonts wired in.

## Ask

1. **Next.js or Express?**
   - **Next.js**: one app for pages and server code. Recommend it for shops, landing pages, blogs and anything that must show up in search.
   - **Express + React**: a separate API and a Vite front end. Recommend it when they already know Express, or other apps will use the same API.
   - If they only need a few static pages, say that Next.js covers it without a server to run.
2. **Do visitors need accounts?** Most first versions don't.
   - **None** (recommend unless the goal needs sign-in)
   - **Clerk**: ready-made sign-in screens on Clerk's servers. Quickest, needs a Clerk account, paid above its free limits.
   - **Better Auth**: open source, users stay in their own database, more to set up.
3. Extras only when the brief needs them: payments, database, content editor.

Save: `MF pick stack "Next.js" --by person`, `MF pick accounts "None" --by person`.

## Set up

Your memory of versions and commands is probably out of date. Use `@latest`, check `npm view <package> version`, and read the help or docs that ship with what you installed. Next.js puts its own docs in `node_modules/next/dist/docs/`. The commands below worked on 30 December 2026 with Next.js 16.5, Tailwind CSS 4.3, shadcn 4.24, GSAP 3.15 and Express 5.3. If one fails, read `--help` before trying a workaround.

### Next.js

The app is made in a temporary folder because the installer refuses a folder that already has files.

```
npx create-next-app@latest app-tmp --ts --tailwind --app --eslint --src-dir --use-npm --yes --disable-git
MF adopt app-tmp
npx shadcn@latest init -y -d
```

To publish as plain files (GitHub Pages, for example), set `output: "export"` in `next.config.ts` and turn `cacheComponents` and `partialPrefetching` off, because the build refuses them together.

### Express + React

```
npx shadcn@latest init -y -t vite -n web -b radix -p nova
mkdir -p api/src && cd api && npm init -y && npm pkg set type=module
npm install express && npm install -D typescript tsx @types/express @types/node
```

`web/` is the site and `api/` the server. Add a `/api` proxy in `web/vite.config.ts` so both share one address while developing. The Vite template creates its own `.git` in `web/`; ask before removing it if the project should be one repository.

### Both

- Animation, only for the motion level chosen: `npm install gsap @gsap/react` for Scroll story and Product film. Gentle and Still need only CSS. Add `lenis` only if the person asks for smooth scrolling, because it changes how the page scrolls for everyone.
- Offer GSAP's own skills to the person, since they teach correct GSAP: `npx skills add greensock/gsap-skills`.
- Add shadcn components when a section needs one, not all at once.

### Accounts

- **Clerk**: follow https://clerk.com/docs/nextjs/getting-started/quickstart. In Next.js 16 the file is `proxy.ts`; it was `middleware.ts` before.
- **Better Auth**: follow https://www.better-auth.com/docs/installation.

The person creates the accounts and puts keys into `.env.local` themselves. Never ask them to paste a secret key into the chat, and check that `.env*` is in `.gitignore`.

## Wire in the design

A fresh shadcn app looks like every other fresh shadcn app until you do this.

1. In the main CSS file, put the palette from `design/tokens.json` in `:root`, and point shadcn's names at it: `--background: var(--paper); --foreground: var(--ink); --primary: var(--rust);`. Also expose your own names in `@theme inline` (`--color-ink: var(--ink)`) so `bg-ink` works. Delete the sidebar and chart colours, and `.dark` if there is no dark theme.
2. Load the chosen fonts and check them on screen. In Next.js, shadcn's CSS expects a variable called `--font-sans`, while the starter layout defines `--font-geist-sans`. If you leave that, text silently falls back to a browser font. Give your font `variable: "--font-sans"`.
3. Remove the starter page and its images.
4. Run the build, then `MF check`. The shadcn defaults you forgot will show up here.

Record the installed versions: `MF log "Set up Next.js 16.5.3, Tailwind 4.3.3, shadcn 4.24.1." --next "Build the header and first screen"`, then `MF done stack`.
