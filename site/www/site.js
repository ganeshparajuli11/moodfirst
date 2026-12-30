const root = document.documentElement
const buttons = [...document.querySelectorAll('[data-set]')]
const mark = () => buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === root.dataset.look)))
const set = (look) => {
  root.dataset.look = look
  mark()
  try { localStorage.look = look } catch {}
  history.replaceState(null, '', '#' + look)
}
buttons.forEach((b) => b.addEventListener('click', () => {
  // Keep the section being read in place while the layout around it changes.
  const here = [...document.querySelectorAll('main > section')].find((s) => s.getBoundingClientRect().bottom > 80)
  const top = here.getBoundingClientRect().top
  const go = () => { set(b.dataset.set); if (scrollY > 0) scrollBy({ top: here.getBoundingClientRect().top - Math.min(top, 0), behavior: 'instant' }) }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (document.startViewTransition && !calm) document.startViewTransition(go)
  else go()
}))
mark()

const copy = document.getElementById('copy')
copy.addEventListener('click', async () => {
  const code = copy.previousElementSibling
  try { await navigator.clipboard.writeText(code.textContent); copy.textContent = 'Copied' } catch {
    getSelection().selectAllChildren(code); copy.textContent = 'Selected'
  }
  setTimeout(() => { copy.textContent = 'Copy' }, 2000)
})
