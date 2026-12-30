"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import bottle from "@/assets/bottle.webp";
import { Bottle } from "@/components/bottle";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const line = "Perfume moves all day. This one starts as light, warms into amber, and leaves as smoke.";

export function Film() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const hero = root.current!.querySelector<HTMLElement>("[data-hero]")!;
        const glass = root.current!.querySelector<HTMLElement>("[data-bottle]")!;
        // The clear part of the liquid is about 40% of the bottle's width and 24% of its height.
        const fill = () => Math.max(innerWidth / (glass.offsetWidth * 0.4), innerHeight / (glass.offsetHeight * 0.24)) * 1.15;

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: hero, start: "top top", end: "+=220%", pin: true, scrub: 0.6, invalidateOnRefresh: true },
          })
          .to("[data-left]", { xPercent: -60, autoAlpha: 0, duration: 0.45 }, 0)
          .to("[data-right]", { xPercent: 60, autoAlpha: 0, duration: 0.45 }, 0)
          .to("[data-intro]", { autoAlpha: 0, y: 40, duration: 0.2 }, 0)
          .to("[data-bottle] [data-label]", { autoAlpha: 0, duration: 0.25 }, 0.15)
          .to("[data-bottle]", { scale: fill, ease: "power2.in", duration: 1 }, 0)
          .to("[data-flood]", { autoAlpha: 1, duration: 0.16 }, 0.66)
          .to({}, { duration: 0.02 });

        gsap.from("[data-word]", {
          opacity: 0.14,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: "[data-line]", start: "top 80%", end: "bottom 55%", scrub: 0.4 },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <section data-hero className="relative h-svh min-h-[560px] overflow-hidden bg-white text-cap">
        <h1 className="absolute inset-0 flex flex-col items-center justify-between pt-[11svh] pb-[16svh] text-[31vw] leading-[0.8] md:flex-row md:px-[3vw] md:py-0 md:text-[22.5vw]">
          <span data-left className="md:-mt-[8vh]">Low</span> <span data-right className="md:-mt-[8vh]">Sun</span>
        </h1>
        <div className="absolute inset-0 grid place-items-center">
          <div data-bottle className="h-[45svh] origin-[47%_66%] md:h-[78svh]">
            <Bottle priority src={bottle} name="Low Sun" alt="A square glass perfume bottle with a black cap, full of bright yellow perfume" className="rise h-full" />
          </div>
        </div>
        <div data-intro className="absolute inset-x-[4vw] bottom-[4svh] flex items-end justify-between gap-6">
          <p className="max-w-[24ch]">Eau de parfum with bergamot, amber and birch smoke</p>
          <a href="#samples" className="shrink-0 bg-cap px-6 py-4 text-white hover:opacity-85">Try it at home</a>
        </div>
        <div data-flood aria-hidden className="invisible absolute inset-0 bg-sun opacity-0" />
      </section>
      <section className="relative grid min-h-svh items-center bg-sun px-[4vw] pt-[10vh] pb-[22vh] text-cap motion-safe:-mt-[30svh]">
        <p data-line className="max-w-[17ch] font-heading text-[clamp(2.6rem,7.6vw,7.5rem)] leading-[1.03] tracking-[-0.02em]">
          <span className="sr-only">{line}</span>
          <span aria-hidden>
            {line.split(" ").map((w, i) => (
              <span key={i} data-word>{w} </span>
            ))}
          </span>
        </p>
      </section>
    </div>
  );
}
