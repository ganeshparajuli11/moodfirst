# Choose

Goal: the person has picked the look from things they can see, and it is written in `DESIGN.md` and `design/tokens.json`.

## 1. Make three directions

Every direction needs a reason that comes from this product, this audience or a reference. Test each one: put a competitor's logo on it. If it still fits, it is too general, so start that one again.

The three must differ in structure, not only in colour. Change at least the layout, the type and the main idea. A useful spread is:

- **A**: the field's look, done very well
- **B**: breaks the strongest habit you found
- **C**: borrows its system from the unrelated field

Before drawing, write each palette and typeface down and ask where it came from. Whatever arrives first without a reason is usually what every AI tool picks: purple gradients, warm cream with a serif and terracotta, black with one neon colour, three equal cards. Those are fine only when the brief itself points there.

Write each as one HTML file in `design/directions/` (`a.html`, `b.html`, `c.html`): the real first screen plus one more section, with the person's real product names and words, working fonts and a taste of the movement. Keep each self-contained and usable at 390px and 1280px. These are sketches, so don't build whole pages.

Then `design/options.json`:

```json
{
  "title": "Vetiver House: pick a direction",
  "options": [
    {
      "id": "A",
      "name": "Short name",
      "idea": "One sentence on the thinking",
      "preview": "directions/a.html",
      "layout": "...", "colour": "...", "type": "...", "motion": "...",
      "from": "Which references taught it",
      "risk": "What could go wrong"
    }
  ]
}
```

Run `MF board`, look at each direction yourself at 390px and 1280px, fix what is broken, then open `design/board.html` for the person. If you send pictures instead, screenshot each direction file on its own, because a full-page capture of the board leaves previews further down blank. Recommend one and say why. Mixing is welcome ("layout from A, colours from C"). If they like none, ask what is wrong with the closest one and make two more.

## 2. Settle the details

Ask in this order, one or two at a time, always with a recommendation:

| Key | Choices to offer |
| --- | --- |
| `direction` | A, B, C or a mix |
| `layout`, `colour`, `type` | Follow the direction, or swap one |
| `motion` | **Still**: hover and focus only. **Gentle**: short entrances. **Scroll story**: a few pinned scenes moved by scrolling (GSAP). **Product film**: one object carries the page as you scroll, the approach Apple's product pages made familiar (GSAP, needs strong images or 3D) |
| `theme` | Light, dark, or both |

Say what motion costs: "Product film" needs image frames or a 3D model and the most work on phones. One sharp product photo on a plain background is enough for a short film: cut it out, then scale it until its colour fills the screen (see `motion.md`). With no usable photo, recommend "Scroll story".

Save each one, for example `MF pick motion "Scroll story: one pinned scene" --by person --why "wants an Apple feel, has no 3D"`.

## 3. Write the design down

`DESIGN.md`, in the project root, under 150 lines so it is always read in full:

1. The idea in two sentences
2. Colours: name, hex, what it is for, what it is never for
3. Type: fonts, sizes, weights, line length
4. Layout: grid, spacing steps, how sections differ from each other
5. Shape: corners, borders, shadows
6. Motion: level, durations, easing, the one memorable moment, the reduced-motion version
7. Voice: how it talks, with two example lines
8. Components: filled in while building, with file paths

Write rules as what to do. "Headlines sit on the left edge" guides better than a list of banned things.

`design/tokens.json` is what the checker reads:

```json
{
  "colours": { "ink": "#1b2a24", "paper": "#e9efe9" },
  "fonts": ["Familjen Grotesk"],
  "pairs": [["ink", "paper"], ["rust", "paper", 3]],
  "alsoAllowed": [],
  "ignore": ["src/components/ui"]
}
```

`pairs` lists text colour, background and the lowest contrast allowed: 4.5 for normal text (the default), 3 for large text.

Finish with `MF done choose`.
