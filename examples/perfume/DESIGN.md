# Slow Hours design

One perfume, one film. You start in front of the bottle, go through the glass, and come out the other side at midnight.

This replaced an earlier version built around a drawn chart. The reasons are in `design/log.md`.

## Colours

All taken from the bottle photo.

| Name | Hex | For |
| --- | --- | --- |
| white | #ffffff | The studio behind the bottle, text on dark |
| sun | #ffd400 | The liquid. Fills the whole screen or is not used |
| cap | #0c0a08 | Text on light, night scenes |
| ash | #b9b2a8 | Secondary text on cap |
| slate | #c9dcda | Behind Wet Slate only |
| coal | #2a0c07 | Behind Banked Fire only |

## Type

Tenor Sans for headings: large, sentence case, line height 0.9 to 1.05, never bold. Figtree 400 and 500 for text at 18px, up to 42 characters wide over photos.

## Layout

Every scene fills the screen with one photo or one flat colour. Text sits in a corner, 4vw from the edge, on the quiet part of the photo. No boxes around text, no cards.

## Photos

Real photography only, from Unsplash, with credits in the footer. The bottle has no brand on it. Wet Slate and Banked Fire are the same photo with the liquid recoloured. Replace all of it with the maker's own photos before launch.

## Motion

Product film, in this order:

1. The name parts and the bottle grows until its liquid fills the screen (`src/components/film.tsx`)
2. A sentence lights up word by word (`src/components/film.tsx`)
3. Three photos wipe upward: 9 am, noon, midnight (`src/components/hours.tsx`)

After that the page is calm: only slow drift on photos and a small lift on hover. With reduced motion every scene is a still, full-screen picture and all text is visible.

## Voice

Short and physical. "It starts as light." "By midnight it is smoke."

## Components

- Bottle with printed label: `src/components/bottle.tsx`
- Drifting photo: `src/components/drift.tsx`
- Sample set button: `src/components/add-samples.tsx`
