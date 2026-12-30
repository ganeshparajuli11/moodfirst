import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { board, check, contrast, main } from '../skills/moodfirst/scripts/moodfirst.mjs'

const fresh = () => { const r = mkdtempSync(join(tmpdir(), 'mf-')); main(['init', '--name', 'Scent Lab', '--idea', 'perfume shop'], r); return r }
const put = (r, f, s) => { mkdirSync(dirname(join(r, f)), { recursive: true }); writeFileSync(join(r, f), s) }
const get = (r, f) => readFileSync(join(r, f), 'utf8')
const tokens = (r, x = {}) => put(r, 'design/tokens.json', JSON.stringify({ colours: { ink: '#111111', paper: '#ffffff' }, fonts: ['Syne'], ...x }))

test('init writes state, log and rules once', () => {
  const r = fresh()
  assert.match(get(r, 'AGENTS.md'), /Design memory/)
  assert.equal(get(r, 'CLAUDE.md'), '@AGENTS.md\n')
  assert.throws(() => main(['init', '--name', 'a', '--idea', 'b'], r), /already/)
})
test('init keeps existing agent files', () => {
  const r = mkdtempSync(join(tmpdir(), 'mf-'))
  put(r, 'CLAUDE.md', '# Mine\n'); put(r, 'AGENTS.md', '# Also mine\n')
  main(['init', '--name', 'a', '--idea', 'b'], r)
  assert.match(get(r, 'CLAUDE.md'), /^# Mine[\s\S]*Design memory/)
  assert.match(get(r, 'AGENTS.md'), /^# Also mine[\s\S]*Design memory/)
})
test('a choice cannot be changed silently', () => {
  const r = fresh()
  assert.throws(() => main(['pick', 'motion', 'calm'], r), /who chose/)
  main(['pick', 'motion', 'calm', '--by', 'person'], r)
  assert.throws(() => main(['pick', 'motion', 'wild', '--by', 'person'], r), /already "calm"/)
  main(['pick', 'motion', 'wild', '--by', 'person', '--change', '--why', 'they asked'], r)
  assert.equal(JSON.parse(get(r, 'design/state.json')).history[0].value, 'calm')
  assert.match(get(r, 'design/log.md'), /from "calm" to "wild"/)
})
test('phases need their choices and files', () => {
  const r = fresh()
  assert.throws(() => main(['done', 'brief'], r), /audience, goal/)
  assert.throws(() => main(['done', 'choose'], r), /current phase is brief/)
  for (const k of ['audience', 'goal']) main(['pick', k, 'x', '--by', 'person'], r)
  main(['done', 'brief'], r)
  assert.throws(() => main(['done', 'research'], r), /references\.md is missing/)
  put(r, 'design/references.md', 'x')
  assert.match(main(['done', 'research'], r), /choose/)
})
test('status tells a new session where work stopped', () => {
  const r = fresh()
  main(['log', 'Built the header.', '--next', 'Build the scent list'], r)
  const s = main(['status'], r)
  assert.match(s, /Next: Build the scent list/); assert.match(s, /Built the header/); assert.match(s, /do not build pages/)
})
test('hook status is silent outside a moodfirst project', () => {
  assert.equal(main(['status', '--hook'], mkdtempSync(join(tmpdir(), 'mf-'))), '')
})
test('board escapes text and refuses bad previews', () => {
  const r = fresh()
  put(r, 'design/directions/a.html', 'a')
  const o = (id, preview) => ({ id, name: '<b>x</b>', idea: 'i', preview })
  put(r, 'design/options.json', JSON.stringify({ options: [o('A', 'directions/a.html'), o('B', 'directions/a.html')] }))
  board(r)
  assert.ok(!get(r, 'design/board.html').includes('<b>x</b>'))
  put(r, 'design/options.json', JSON.stringify({ options: [o('A', '../../x.html'), o('B', 'directions/a.html')] }))
  assert.throws(() => board(r), /relative/)
  put(r, 'design/options.json', JSON.stringify({ options: [o('A', 'directions/a.html')] }))
  assert.throws(() => board(r), /at least two/)
})
test('adopt keeps design files and merges agent files', () => {
  const r = fresh()
  put(r, 'app-tmp/package.json', '{"name":"app-tmp"}'); put(r, 'app-tmp/AGENTS.md', '# Next rules'); put(r, 'app-tmp/src/a.ts', '')
  main(['adopt', 'app-tmp'], r)
  assert.equal(JSON.parse(get(r, 'package.json')).name, 'scent-lab')
  assert.match(get(r, 'AGENTS.md'), /# Next rules[\s\S]*Design memory/)
  assert.ok(existsSync(join(r, 'src/a.ts')) && !existsSync(join(r, 'app-tmp')))
})
test('adopt refuses to overwrite or leave the project', () => {
  const r = fresh()
  put(r, 'app-tmp/package.json', '{}'); put(r, 'package.json', '{"name":"keep"}')
  assert.throws(() => main(['adopt', 'app-tmp'], r), /already exist/)
  assert.match(get(r, 'package.json'), /keep/)
  assert.throws(() => main(['adopt', '../x'], r), /inside this project/)
})
test('check finds drift', () => {
  const r = fresh(); tokens(r)
  put(r, 'src/a.tsx', '<div className="bg-purple-500 text-[#ABC]" style={{color:"rgb(1, 2, 3)"}}/>')
  put(r, 'src/b.css', 'h1{font-family:Inter,sans-serif}')
  put(r, 'src/c.tsx', "import { Inter, Syne } from 'next/font/google'")
  put(r, 'src/d.tsx', 'gsap.to(".x",{x:1})')
  const w = check(r).problems.map((p) => p.what).join('\n')
  for (const s of ['bg-purple-500', '#ABC', 'rgb(1, 2, 3)', 'font "inter"', 'reduced-motion']) assert.ok(w.includes(s), s)
  assert.equal(check(r).problems.length, 6)
})
test('check accepts tokens, variables and anchors', () => {
  const r = fresh(); tokens(r, { pairs: [['ink', 'paper']] })
  put(r, 'src/a.tsx', '<a href="#fade" className="bg-ink text-[#FFF]">&#169;</a>')
  put(r, 'src/b.css', ':root{--ink:#111;--p:#ffffff}h1{font-family:var(--x);fill:url(#abc)}h2{font-family:"Syne"}')
  put(r, 'node_modules/x/a.css', 'a{color:#123456}')
  assert.deepEqual(check(r).problems, [])
})
test('check reports weak contrast', () => {
  const r = fresh(); tokens(r, { colours: { ink: '#999999', paper: '#ffffff' }, pairs: [['ink', 'paper']] })
  assert.match(check(r).problems[0].what, /contrast 2\.85/)
  assert.equal(Math.round(contrast('#000000', '#ffffff')), 21)
})
test('a plain HTML site can finish the stack phase', () => {
  const r = fresh()
  const s = JSON.parse(get(r, 'design/state.json')); s.phase = 'stack'
  put(r, 'design/state.json', JSON.stringify(s))
  for (const k of ['stack', 'accounts']) main(['pick', k, 'x', '--by', 'person'], r)
  assert.throws(() => main(['done', 'stack'], r), /missing/)
  put(r, 'www/index.html', 'x')
  assert.match(main(['done', 'stack'], r), /build/)
})
