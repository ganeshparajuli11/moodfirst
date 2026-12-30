#!/usr/bin/env node
// moodfirst: keeps a site's design decisions on disk and checks the code against them.
// No dependencies. Node 20 or newer.
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { basename, join, relative, resolve } from 'node:path'

export const PHASES = ['brief', 'research', 'choose', 'stack', 'build']
const NEEDS = {
  brief: ['audience', 'goal'],
  research: [],
  choose: ['direction', 'layout', 'colour', 'type', 'motion', 'theme'],
  stack: ['stack', 'accounts'],
  build: [],
}
const FILES = { brief: [], research: ['design/references.md'], choose: ['DESIGN.md', 'design/tokens.json'], stack: ['package.json|web/package.json|index.html|www/index.html|public/index.html'], build: [] }
const START = '<!-- moodfirst:start -->'
const END = '<!-- moodfirst:end -->'

class UserError extends Error {}
const fail = (m) => { throw new UserError(m) }
const today = () => new Date().toISOString().slice(0, 10)
const paths = (root) => ({
  dir: join(root, 'design'),
  state: join(root, 'design/state.json'),
  log: join(root, 'design/log.md'),
  tokens: join(root, 'design/tokens.json'),
  options: join(root, 'design/options.json'),
  board: join(root, 'design/board.html'),
})

export function load(root) {
  const p = paths(root).state
  if (!existsSync(p)) fail('No design/state.json here. Run: moodfirst.mjs init --name "Project" --idea "one line"')
  try { return JSON.parse(readFileSync(p, 'utf8')) } catch { return fail('design/state.json is not valid JSON. Fix it by hand; nothing was changed.') }
}
function save(root, state) {
  state.updated = today()
  const p = paths(root).state
  writeFileSync(p + '.tmp', JSON.stringify(state, null, 2) + '\n')
  renameSync(p + '.tmp', p)
}
function addLog(root, line) {
  const p = paths(root).log
  const old = existsSync(p) ? readFileSync(p, 'utf8') : '# Design log\n\nNewest at the bottom.\n'
  writeFileSync(p, old.trimEnd() + `\n\n- ${today()}: ${line}\n`)
}

const RULES = `${START}
## Design memory (moodfirst)

This project's look was chosen on purpose. Before any UI work:

1. Read \`design/state.json\` (choices, current phase, next step), the end of \`design/log.md\`, and \`DESIGN.md\` once it exists.
2. Use only the colours, fonts, radii and motion written in \`DESIGN.md\` and \`design/tokens.json\`. If something is missing, propose an addition and ask before using it.
3. Reuse existing components before making new ones. Change only what was asked for.
4. When you stop, update \`design/log.md\` and the \`next\` field in \`design/state.json\`.
${END}`

function upsertBlock(file) {
  const old = existsSync(file) ? readFileSync(file, 'utf8') : ''
  const a = old.indexOf(START), b = old.indexOf(END)
  const next = a >= 0 && b > a ? old.slice(0, a) + RULES + old.slice(b + END.length) : (old.trimEnd() ? old.trimEnd() + '\n\n' : '') + RULES + '\n'
  writeFileSync(file, next)
}
export function writeRules(root) {
  upsertBlock(join(root, 'AGENTS.md'))
  const claude = join(root, 'CLAUDE.md')
  if (!existsSync(claude)) writeFileSync(claude, '@AGENTS.md\n')
  else if (!/^@AGENTS\.md\s*$/m.test(readFileSync(claude, 'utf8'))) upsertBlock(claude)
}

export function init(root, { name, idea }) {
  if (!name || !idea) fail('init needs --name and --idea')
  if (existsSync(paths(root).state)) fail('This project already has design/state.json. Run status to pick up where it stopped.')
  mkdirSync(paths(root).dir, { recursive: true })
  save(root, { version: 1, name, idea, phase: 'brief', done: [], choices: {}, history: [], next: 'Finish the brief', created: today() })
  addLog(root, `Started ${name}: ${idea}`)
  writeRules(root)
}

export function pick(root, key, value, { why, by, change } = {}) {
  if (!key || !value) fail('pick needs a key and a value')
  if (!['person', 'agent'].includes(by)) fail('Say who chose: --by person, or --by agent when they told you to decide')
  const state = load(root)
  const old = state.choices[key]
  if (old && old.value === value) return state
  if (old && !change) fail(`${key} is already "${old.value}" (chosen by ${old.by}). Ask the person first, then add --change.`)
  if (old) state.history.push({ key, ...old, replaced: today() })
  state.choices[key] = { value, why: why || '', by, at: today() }
  save(root, state)
  addLog(root, old ? `Changed ${key} from "${old.value}" to "${value}"${why ? ` because ${why}` : ''}` : `Chose ${key}: ${value}${why ? ` (${why})` : ''}`)
  return state
}

export function finish(root, phase) {
  const state = load(root)
  if (!PHASES.includes(phase)) fail(`Phases are: ${PHASES.join(', ')}`)
  if (phase !== state.phase) fail(`The current phase is ${state.phase}, not ${phase}`)
  const missing = NEEDS[phase].filter((k) => !state.choices[k])
  if (missing.length) fail(`Not finished: no choice saved for ${missing.join(', ')}`)
  const noFile = FILES[phase].filter((f) => !f.split('|').some((x) => existsSync(join(root, x))))
  if (noFile.length) fail(`Not finished: ${noFile.join(', ')} is missing`)
  if (!state.done.includes(phase)) state.done.push(phase)
  state.phase = PHASES[PHASES.indexOf(phase) + 1] || 'build'
  state.next = phase === 'build' ? 'First version is built. Make the changes the person asks for.' : `Start the ${state.phase} phase`
  save(root, state)
  addLog(root, `Finished the ${phase} phase`)
  return state
}

export function logWork(root, did, next) {
  if (!did || !next) fail('log needs what was done and --next "what comes next"')
  const state = load(root)
  state.next = next
  save(root, state)
  addLog(root, `${did} Next: ${next}`)
}

export function status(root) {
  const s = load(root)
  const out = [`${s.name}: ${s.idea}`, `Phase: ${s.phase} (${PHASES.map((p) => (s.done.includes(p) ? '✓' : p === s.phase ? '›' : '·') + ' ' + p).join('  ')})`, `Next: ${s.next}`]
  const keys = Object.keys(s.choices)
  if (keys.length) out.push('Choices:', ...keys.map((k) => `  ${k}: ${s.choices[k].value}${s.choices[k].by === 'agent' ? ' (agent decided)' : ''}`))
  const log = existsSync(paths(root).log) ? readFileSync(paths(root).log, 'utf8').split('\n').filter((l) => l.startsWith('- ')).slice(-3) : []
  if (log.length) out.push('Last entries:', ...log.map((l) => '  ' + l.slice(2)))
  out.push(existsSync(join(root, 'DESIGN.md')) ? 'Read DESIGN.md before any UI work.' : 'No DESIGN.md yet: the look is not chosen, so do not build pages.')
  return out.join('\n')
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
export function board(root) {
  const p = paths(root)
  if (!existsSync(p.options)) fail('Write design/options.json first (see references/choose.md)')
  const { title, options } = JSON.parse(readFileSync(p.options, 'utf8'))
  if (!Array.isArray(options) || options.length < 2) fail('Offer at least two options')
  for (const o of options) {
    for (const k of ['id', 'name', 'idea', 'preview']) if (!o[k]) fail(`Option ${o.id || '?'} has no ${k}`)
    if (!/^[\w-]+(\/[\w-]+)*\.html$/.test(o.preview)) fail(`preview must be a relative .html path inside design/: ${o.preview}`)
    if (!existsSync(join(p.dir, o.preview))) fail(`design/${o.preview} does not exist`)
  }
  const row = (o, k, label) => (o[k] ? `<dt>${label}</dt><dd>${esc(o[k])}</dd>` : '')
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title || 'Choose a direction')}</title>
<style>
:root{color-scheme:light dark;--bg:light-dark(#f4f4f2,#161616);--fg:light-dark(#1b1b1b,#eee);--dim:light-dark(#5c5c5c,#a8a8a8);--line:light-dark(#d2d2ce,#383838)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,sans-serif;padding:clamp(16px,4vw,48px)}
h1{font-size:1.5rem;font-weight:600;margin:0 0 .25rem}p{margin:0;color:var(--dim);max-width:65ch}section{margin-top:40px;padding-top:24px;border-top:1px solid var(--line)}
h2{font-size:1.125rem;margin:0}.f{position:relative;margin:16px 0;overflow:hidden;border:1px solid var(--line);background:#fff}
iframe{border:0;width:1280px;height:800px;transform-origin:0 0;display:block}dl{display:grid;grid-template-columns:max-content 1fr;gap:4px 20px;margin:0 0 16px}dt{color:var(--dim)}dd{margin:0}
button,a.b{font:inherit;color:var(--bg);background:var(--fg);border:0;padding:10px 16px;border-radius:6px;cursor:pointer;display:inline-block;text-decoration:none}a.b{background:none;color:var(--fg);text-decoration:underline}
</style>
<h1>${esc(title || 'Choose a direction')}</h1><p>Each one is a live page, so scroll and hover inside it. You can mix them, for example "layout from A, colours from C". Copy a choice and paste it back to your AI tool.</p>
${options.map((o) => `<section><h2>${esc(o.id)}. ${esc(o.name)}</h2><p>${esc(o.idea)}</p><div class="f"><iframe src="${esc(o.preview)}" title="Preview of ${esc(o.name)}"></iframe></div>
<dl>${row(o, 'layout', 'Layout')}${row(o, 'colour', 'Colour')}${row(o, 'type', 'Type')}${row(o, 'motion', 'Motion')}${row(o, 'from', 'Learned from')}${row(o, 'risk', 'Watch out for')}</dl>
<button data-t="${esc(`I choose ${o.id}, ${o.name}.`)}">Copy "I choose ${esc(o.id)}"</button> <a class="b" href="${esc(o.preview)}" target="_blank">Open full size</a></section>`).join('\n')}
<script>
const fit=()=>document.querySelectorAll('.f').forEach(f=>{const i=f.firstElementChild,phone=f.clientWidth<600,w=phone?390:1280,h=phone?700:800,s=f.clientWidth/w;i.style.width=w+'px';i.style.height=h+'px';i.style.transform='scale('+s+')';f.style.height=h*s+'px'});
addEventListener('resize',fit);fit();
document.querySelectorAll('button').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.t);b.textContent='Copied. Paste it to your AI tool.'}catch{b.textContent=b.dataset.t}}));
</script></html>
`
  writeFileSync(p.board, html)
  return p.board
}

// Move a freshly scaffolded app into the project root without losing the design files.
export function adopt(root, dir) {
  const from = resolve(root, dir || '')
  if (!dir || relative(root, from).startsWith('..') || from === resolve(root)) fail('adopt needs a scaffold folder inside this project')
  if (!existsSync(join(from, 'package.json'))) fail(`${dir} has no package.json`)
  const merge = new Set(['AGENTS.md', 'CLAUDE.md', '.gitignore'])
  const items = readdirSync(from).filter((f) => f !== '.git')
  const clash = items.filter((f) => existsSync(join(root, f)) && !merge.has(f))
  if (clash.length) fail(`These already exist, so nothing was moved: ${clash.join(', ')}`)
  for (const f of items) {
    const a = join(from, f), b = join(root, f)
    if (existsSync(b)) {
      const add = readFileSync(a, 'utf8').trim(), old = readFileSync(b, 'utf8')
      if (!old.includes(add)) writeFileSync(b, add + '\n\n' + old)
    } else renameSync(a, b)
  }
  rmSync(from, { recursive: true, force: true })
  const pkg = join(root, 'package.json')
  const j = JSON.parse(readFileSync(pkg, 'utf8'))
  j.name = load(root).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'site'
  writeFileSync(pkg, JSON.stringify(j, null, 2) + '\n')
  writeRules(root)
}

const SKIP = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'out', 'coverage', 'design', 'public', '.turbo', '.vercel'])
const CODE = /\.(css|scss|tsx|jsx|ts|js|mjs|html|vue|svelte|astro|mdx)$/
const PALETTE = /(?<![\w-])(?:bg|text|border|from|via|to|ring|fill|stroke|outline|decoration|shadow|accent|caret|divide|placeholder)-(?:slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00|950)(?![\w-])/g
const COLOUR = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\([^)]*\)/gi
const GENERIC = new Set(['serif', 'sans-serif', 'monospace', 'system-ui', 'ui-sans-serif', 'ui-serif', 'ui-monospace', 'inherit', 'initial', 'unset', 'cursive', 'fantasy', 'emoji', 'math'])

const norm = (c) => {
  let v = c.toLowerCase().replace(/\s+/g, '')
  if (/^#[0-9a-f]{3,4}$/.test(v)) v = '#' + [...v.slice(1)].map((x) => x + x).join('')
  return v
}
function walk(dir, ignore, root, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f), rel = relative(root, p).replaceAll('\\', '/')
    if (SKIP.has(f) || ignore.some((i) => rel === i || rel.startsWith(i.replace(/\/$/, '') + '/'))) continue
    const st = statSync(p, { throwIfNoEntry: false })
    if (!st) continue
    if (st.isDirectory()) walk(p, ignore, root, out)
    else if (CODE.test(f) && !/\.config\.|\.d\.ts$/.test(f) && st.size < 1e6) out.push(p)
  }
  return out
}
const lum = (hex) => {
  const n = norm(hex).slice(1, 7)
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }

export function check(root) {
  const p = paths(root)
  if (!existsSync(p.tokens)) fail('No design/tokens.json yet, so there is nothing to check against')
  const t = JSON.parse(readFileSync(p.tokens, 'utf8'))
  if (!t.colours || !Array.isArray(t.fonts)) fail('design/tokens.json needs "colours" and "fonts"')
  for (const [k, v] of Object.entries(t.colours)) if (!/^#[0-9a-f]{6}$/i.test(v)) fail(`Colour ${k} must be a six-digit hex value, not "${v}"`)
  const allowed = new Set([...Object.values(t.colours), ...(t.alsoAllowed || [])].map(norm))
  const fonts = new Set(t.fonts.map((f) => f.toLowerCase()))
  const problems = []
  const add = (file, line, what, fix) => problems.push({ file, line, what, fix })
  for (const [fg, bg, min = 4.5] of t.pairs || []) {
    if (!t.colours[fg] || !t.colours[bg]) { add('design/tokens.json', 0, `pair ${fg} on ${bg} names a colour that is not in the palette`, 'fix the name'); continue }
    const r = contrast(t.colours[fg], t.colours[bg])
    if (r < min) add('design/tokens.json', 0, `${fg} on ${bg} has contrast ${r.toFixed(2)}, below ${min}`, 'change one of the two colours')
  }
  const files = walk(root, t.ignore || ['src/components/ui', 'components/ui', 'web/src/components/ui'], root)
  for (const f of files) {
    const rel = relative(root, f)
    readFileSync(f, 'utf8').split('\n').forEach((raw, i) => {
      if (raw.includes('moodfirst-ignore')) return
      const line = raw.replace(/&#x?[0-9a-f]+;/gi, '').replace(/(href|to|id|url)=(["'])#[^"']*\2/gi, '').replace(/url\(\s*["']?#[^)]*\)/gi, '')
      for (const m of line.matchAll(COLOUR)) if (!/var\(/.test(m[0]) && !allowed.has(norm(m[0]))) add(rel, i + 1, `colour ${m[0]} is not in the palette`, 'use a token, or ask to add it')
      for (const m of line.matchAll(PALETTE)) add(rel, i + 1, `${m[0]} is a stock Tailwind colour`, 'use a token class')
      const fam = line.match(/font-family\s*:\s*([^;}]+)/i) || line.match(/fontFamily\s*:\s*["'`]([^"'`]+)/)
      if (fam && !/var\(/.test(fam[1])) {
        const first = fam[1].split(',')[0].replace(/["']/g, '').trim().toLowerCase()
        if (!GENERIC.has(first) && !fonts.has(first)) add(rel, i + 1, `font "${first}" is not in the design`, 'use a chosen font')
      }
      const g = line.match(/import\s*\{([^}]+)\}\s*from\s*["']next\/font\/google["']/)
      if (g) for (const n of g[1].split(',')) { const x = n.split(/\s+as\s+/)[0].trim().replaceAll('_', ' ').toLowerCase(); if (x && !fonts.has(x)) add(rel, i + 1, `font "${x}" is not in the design`, 'use a chosen font') }
    })
    if (/\.(tsx|jsx|ts|js|vue|svelte|astro|html)$/.test(f)) {
      const src = readFileSync(f, 'utf8')
      if (/\bgsap\.(to|from|fromTo|timeline)\b/.test(src) && !/prefers-reduced-motion/.test(src)) add(rel, 0, 'GSAP animation with no reduced-motion path', 'wrap it in gsap.matchMedia() with prefers-reduced-motion')
    }
  }
  return { files: files.length, problems }
}

function parse(argv) {
  const pos = [], opt = {}
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) { const k = argv[i].slice(2); if (['change', 'hook'].includes(k)) opt[k] = true; else opt[k] = argv[++i] } else pos.push(argv[i])
  }
  return { pos, opt }
}
const HELP = `moodfirst: design memory and checks for AI-built sites
  init --name N --idea "one line"            start a project here
  status                                     where the work stopped and what is chosen
  pick KEY "value" --by person|agent [--why "..."] [--change]
  log "what was done" --next "what is next"  save progress before stopping
  done PHASE                                 ${PHASES.join(' | ')}
  board                                      design/options.json -> design/board.html
  adopt FOLDER                               move a scaffolded app into this folder
  check                                      compare the code with design/tokens.json`

export function main(argv, root = process.cwd()) {
  const [cmd, ...rest] = argv
  const { pos, opt } = parse(rest)
  if (cmd === 'init') { init(root, opt); return 'Started. Read references/brief.md next.' }
  if (cmd === 'status') { if (opt.hook && !existsSync(paths(root).state)) return ''; return status(root) }
  if (cmd === 'pick') { pick(root, pos[0], pos[1], opt); return `Saved ${pos[0]}.` }
  if (cmd === 'log') { logWork(root, pos[0], opt.next); return 'Saved.' }
  if (cmd === 'done') return finish(root, pos[0]).next
  if (cmd === 'board') return `Wrote ${board(root)}. Open it for the person.`
  if (cmd === 'adopt') { adopt(root, pos[0]); return 'Moved into the project root.' }
  if (cmd === 'check') {
    const { files, problems } = check(root)
    if (!problems.length) return `Checked ${files} files. Everything matches the design.`
    process.exitCode = 1
    return problems.slice(0, 60).map((x) => `${x.file}${x.line ? ':' + x.line : ''}  ${x.what}; ${x.fix}`).join('\n') + `\n${problems.length} problem${problems.length > 1 ? 's' : ''} in ${files} files.`
  }
  return HELP
}

if (process.argv[1] && basename(process.argv[1]) === 'moodfirst.mjs') {
  try { const out = main(process.argv.slice(2)); if (out) console.log(out) } catch (e) {
    if (process.argv.includes('--hook')) process.exit(0)
    console.error(e instanceof UserError ? e.message : e.stack); process.exit(1)
  }
}
