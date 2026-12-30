# Slow Hours design

A perfume is a day, not a bottle. Every page shows what you smell and when.

## Colours

| Name | Hex | For |
| --- | --- | --- |
| paper | #e9efec | Page background |
| ink | #14231e | Text, main button |
| moss | #4b5f56 | Secondary text on paper |
| bergamot | #cfd64a | Opening notes |
| pepper | #ef6f86 | Middle notes |
| vetiver | #33543f | Notes that last |
| iris | #a9b4ea | Wet Slate only |
| ember | #e8743b | Banked Fire only |

A colour always means an ingredient. Text on bergamot, pepper, iris and ember is ink; text on vetiver is paper.

## Type

Familjen Grotesk for everything. Headlines 500 weight, tight (-0.035em), line height 0.95 to 1. Text 18px, line height 1.5, up to 38 characters wide beside charts and 60 elsewhere.

## Layout

Text starts on the left edge, 4vw in. Charts run the full width and touch both edges. Time always runs left to right. Scents are full-width rows, so their charts line up and can be compared.

## Shape

Corners 2px. No shadows. Sections are separated by colour or space; scent rows by a 1px ink line.

## Motion

Scroll story. The one moment: the day slides sideways while you scroll down. The first chart draws itself once in 1.6s. Hover changes take 160ms. With reduced motion or on a phone, the day is three stacked panels.

## Voice

Plain and exact, about hours and ingredients. "It is mostly gone by lunch." "Cedar stays until you wash it off."

## Components

- Hour chart: `src/components/hour-chart.tsx`
- The day (pinned scene): `src/components/day.tsx`
- Sample set and bag: `src/components/samples.tsx`
