"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HourChart } from "@/components/hour-chart";
import { scents } from "@/lib/scents";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const parts = [
  { time: "9 am", note: "Bergamot", text: "Sharp and green, like tearing the peel. It is mostly gone by lunch.", block: "bg-bergamot text-ink" },
  { time: "Noon", note: "Pink pepper", text: "Warmer, a little rosy. This is what people near you notice.", block: "bg-pepper text-ink" },
  { time: "5 pm", note: "Cedar", text: "Dry wood, close to the skin. It stays until you wash it off.", block: "bg-vetiver text-paper" },
];

export function Day() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(root.current, { overflow: "hidden" });
        gsap.to(strip.current, {
          x: () => -(strip.current!.scrollWidth - root.current!.clientWidth),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=200%", pin: true, scrub: true, invalidateOnRefresh: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="day" aria-label="One day wearing Low Sun">
      <div ref={strip} className="strip">
        <HourChart scent={scents[0]} className="strip-chart" />
        {parts.map((p) => (
          <article key={p.time} className={`relative px-[4vw] py-16 md:pt-[9vh] ${p.block}`}>
            <h2 className="text-[clamp(4rem,13vw,12rem)] leading-[0.9]">{p.time}</h2>
            <p className="mt-5 max-w-[38ch] text-xl md:text-2xl">
              <strong className="font-semibold">{p.note}.</strong> {p.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
