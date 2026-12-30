"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import bergamot from "@/assets/bergamot.webp";
import resin from "@/assets/resin.webp";
import smoke from "@/assets/smoke.webp";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const hours = [
  { time: "9 am", note: "Bergamot", text: "Sharp and green, like tearing the peel. It is mostly gone by lunch.", src: bergamot, alt: "A green bergamot hanging from a leafy branch", place: "justify-end", focus: "object-[62%_50%]" },
  { time: "Noon", note: "Amber", text: "Warm resin with a little honey. This is what people near you notice.", src: resin, alt: "Glowing pieces of orange and yellow amber resin", place: "justify-start pt-[14svh]", focus: "object-[40%_100%]" },
  { time: "Midnight", note: "Birch smoke", text: "Dry and quiet, close to the skin. It is still there on your coat tomorrow.", src: smoke, alt: "White smoke curling across a black background", place: "justify-end", focus: "object-[45%_0%]" },
];

export function Hours() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const scenes = gsap.utils.toArray<HTMLElement>("article", el);
        el.dataset.film = "";
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "+=300%", pin: true, scrub: 0.6 },
        });
        tl.fromTo(scenes[0].querySelector("img"), { scale: 1.18 }, { scale: 1, duration: 1.3 }, 0);
        scenes.slice(1).forEach((s, i) => {
          const at = 0.6 + i * 1.3;
          tl.fromTo(s, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power1.inOut" }, at)
            .fromTo(s.querySelector("img"), { scale: 1.3 }, { scale: 1, duration: 1.5 }, at)
            .from(s.querySelector("[data-copy]"), { y: 90, autoAlpha: 0, duration: 0.35 }, at + 0.4);
        });
        tl.to({}, { duration: 0.25 });
        return () => { delete el.dataset.film; };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="hours" className="hours relative bg-cap text-white" aria-label="Low Sun through the day">
      {hours.map((h) => (
        <article key={h.time} className={`relative flex h-svh flex-col overflow-hidden bg-cap px-[4vw] pb-[6svh] ${h.place}`}>
          <Image src={h.src} alt={h.alt} fill sizes="100vw" className={`object-cover ${h.focus}`} />
          <div aria-hidden className={`absolute inset-0 from-cap/85 via-cap/25 to-transparent ${h.place.includes("start") ? "bg-linear-to-b" : "bg-linear-to-t"}`} />
          <div data-copy className="relative">
            <h2 className="text-[clamp(4.2rem,15vw,15rem)] leading-[0.9]">{h.time}</h2>
            <p className="mt-5 max-w-[42ch] text-xl"><strong className="font-medium">{h.note}.</strong> {h.text}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
