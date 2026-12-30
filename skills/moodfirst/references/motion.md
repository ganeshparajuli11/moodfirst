# Motion

Movement should explain something or make one moment memorable. Pick that one moment and keep the rest quiet. The same fade-up on every section is what makes a page feel generated.

## Defaults

| Use | Time | Easing |
| --- | --- | --- |
| Hover, press, focus | 120 to 200ms | `ease-out` |
| Something appears | 400 to 700ms | `power3.out` |
| Tied to scrolling | the scroll itself | `none`, with `scrub: true` |

Move `transform` and `opacity`. Moving `top`, `width` or `margin` makes phones stutter and pushes other things around.

## A pinned scene in React

The same setup (`useGSAP`, `matchMedia`, one pinned section, `scrub`) runs in `examples/perfume/src/components/day.tsx` in the Moodfirst repo, on GSAP 3.15 and Next.js 16.5.

```tsx
'use client'
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Scene() {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=200%', pin: true, scrub: true },
      })
        .from('[data-step="2"]', { autoAlpha: 0 })
        .from('[data-step="3"]', { autoAlpha: 0 })
    })
  }, { scope: root })
  return <section ref={root}>...</section>
}
```

- Write the finished state in HTML and CSS, and animate **from** a start state. The page then reads properly with reduced motion, on phones and if the script fails.
- Pin a section, animate its children. Animating the pinned element itself makes it jump.
- `useGSAP` cleans up when the page changes. A plain `useEffect` leaves old triggers behind.
- Create triggers in page order, and call `ScrollTrigger.refresh()` after late images or fonts change the height.
- Keep pinned scenes to one or two, each no longer than about two extra screens of scrolling. People came to do something.

## Check it

Scroll down, back up, and reload in the middle. Resize across 768px. Turn on reduced motion. Hover everything and see whether neighbours move. On a phone, use normal scrolling instead of a pinned scene unless it has been tried on a real one.
