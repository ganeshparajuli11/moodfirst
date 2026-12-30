"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// A background photo that moves a little slower than the page.
export function Drift({ src, className = "" }: { src: StaticImageData; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo("img", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} aria-hidden className={`absolute inset-0 overflow-hidden ${className}`}>
      <Image src={src} alt="" fill sizes="100vw" className="scale-[1.18] object-cover" />
    </div>
  );
}
