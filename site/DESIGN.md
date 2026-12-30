# Moodfirst website design

The page proves the point: same words, three looks, and the visitor picks. Each look changes structure, not only colour.

## Looks

| | Paint card (first shown) | Manual | Poster |
| --- | --- | --- | --- |
| Idea | Strips from a paint shop | Flat-pack instructions | One-ink letterpress |
| Colours | tomato, butter, mint, navy on white | black, white, signal blue | cobalt, chalk |
| Type | Rethink Sans, 700 for headings | Overpass, 900 for headings | Big Shoulders, 800, capitals |
| First screen | Text beside four tall strips | Boxed sheet with a line drawing | One line per word, edge to edge |
| Steps | Five tall strips side by side | Boxes in a grid, large numerals | Five full-width lines |
| Corners | 14px at the bottom of strips | 0 | 0 |

## Rules for all looks

- Text starts at the left. Body text 18px, up to 62 characters wide.
- The look switcher stays at the bottom of the screen and is always readable.
- Colours live only in `www/style.css`, as variables per look.
- Motion: one 300ms cross-fade when the look changes, none with reduced motion.

## Voice

Plain, short, honest about limits. "It moves on and asks you for screenshots."

## Components

All in `www/index.html` and `www/style.css`: switcher `.looks`, command box `.cmd`, steps `.steps`.
