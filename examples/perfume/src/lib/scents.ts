// Sample products. Peak and spread are in hours after spraying.
export type Note = { name: string; colour: string; peak: number; spread: number; height: number };
export type Scent = { name: string; line: string; lasts: string; notes: Note[] };

export const HOURS = 9;

export const scents: Scent[] = [
  {
    name: "Low Sun",
    line: "Bright until lunch, then dry wood.",
    lasts: "About 7 hours",
    notes: [
      { name: "Bergamot", colour: "var(--bergamot)", peak: 0.4, spread: 1.3, height: 0.95 },
      { name: "Pink pepper", colour: "var(--pepper)", peak: 2.6, spread: 1.5, height: 0.8 },
      { name: "Cedar", colour: "var(--vetiver)", peak: 5.4, spread: 2.1, height: 0.6 },
    ],
  },
  {
    name: "Wet Slate",
    line: "Cool and powdery. Stays close to the skin.",
    lasts: "About 8 hours",
    notes: [
      { name: "Iris", colour: "var(--iris)", peak: 1.4, spread: 2.2, height: 0.85 },
      { name: "Vetiver", colour: "var(--vetiver)", peak: 5.6, spread: 2.6, height: 0.7 },
    ],
  },
  {
    name: "Banked Fire",
    line: "Orange peel first. The smoke is still there next morning.",
    lasts: "9 hours or more",
    notes: [
      { name: "Orange peel", colour: "var(--ember)", peak: 0.3, spread: 1, height: 0.9 },
      { name: "Clove", colour: "var(--pepper)", peak: 2.2, spread: 1.3, height: 0.6 },
      { name: "Birch smoke", colour: "var(--vetiver)", peak: 6.4, spread: 3.2, height: 0.85 },
    ],
  },
];
