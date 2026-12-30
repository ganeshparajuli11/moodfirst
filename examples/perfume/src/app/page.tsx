import fire from "@/assets/bottle-fire.webp";
import glass from "@/assets/bottle-glass.webp";
import slateBottle from "@/assets/bottle-slate.webp";
import bottle from "@/assets/bottle.webp";
import smoke from "@/assets/smoke.webp";
import wood from "@/assets/wood.webp";
import { AddSamples } from "@/components/add-samples";
import { Bottle } from "@/components/bottle";
import { Drift } from "@/components/drift";
import { Film } from "@/components/film";
import { Hours } from "@/components/hours";

const range = [
  { name: "Low Sun", line: "Bergamot, amber, birch smoke", src: bottle, ground: "bg-sun text-cap" },
  { name: "Wet Slate", line: "Iris, cold rain, vetiver", src: slateBottle, ground: "bg-slate text-cap" },
  { name: "Banked Fire", line: "Orange peel, clove, embers", src: fire, ground: "bg-coal text-white", dark: true },
];

const facts = [
  ["Size", "50 ml"],
  ["Strength", "Eau de parfum"],
  ["Lasts", "About 9 hours"],
  ["Price", "£92"],
];

const credits = [
  ["Akhilesh Sharma", "a-bottle-of-perfume-sitting-on-top-of-a-table-vf6DtLlwjTk"],
  ["Andreas Conrad", "green-lemon-on-leafy-orchard-branch-Nn48Sdb6Jso"],
  ["Safwan Thottoli", "a-close-up-of-some-very-pretty-yellow-rocks-u37SOLQkxfw"],
  ["Pascal Meier", "white-smoke-1uVCTVSn-2o"],
  ["Joshua Gresham", "brown-wooden-door-with-silver-door-knob-GJxNMx-HviM"],
];

export default function Home() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-20 flex justify-between px-[4vw] py-6 text-cap">
        <a href="#top" className="font-heading text-xl">Slow Hours</a>
        <nav aria-label="Main" className="flex gap-6">
          <a href="#range" className="hover:opacity-60">Perfumes</a>
          <a href="#samples" className="hover:opacity-60">Samples</a>
        </nav>
      </header>
      <main id="top">
        <Film />
        <Hours />
        <section className="relative overflow-hidden bg-cap text-white">
          <Drift src={smoke} className="opacity-35" />
          <div className="relative grid items-center gap-12 px-[4vw] py-[16vh] md:min-h-svh md:grid-cols-2">
            <Bottle src={glass} name="Low Sun" alt="The Low Sun bottle glowing against black" className="mx-auto w-[min(72vw,68svh*0.706)] md:w-[min(38vw,80svh*0.706)]" />
            <div>
              <h2 className="text-[clamp(2.8rem,6vw,6.2rem)] leading-none">One bottle. A whole day in it.</h2>
              <dl className="mt-12 max-w-md">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between border-t border-ash/40 py-4">
                    <dt className="text-ash">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
        <section id="range" aria-label="All three perfumes" className="grid md:grid-cols-3">
          {range.map((p) => (
            <article key={p.name} className={`flex min-h-[86svh] flex-col justify-between gap-10 overflow-hidden px-[4vw] pt-[12svh] pb-10 md:px-[2.4vw] ${p.ground}`}>
              <Bottle src={p.src} name={p.name} dark={p.dark} alt={`${p.name} in a square glass bottle`} className="lift mx-auto w-[min(68vw,320px)] md:w-[82%]" />
              <div>
                <h3 className="text-[clamp(2.4rem,4vw,4rem)] leading-none">{p.name}</h3>
                <p className="mt-3">{p.line}</p>
              </div>
            </article>
          ))}
        </section>
        <section id="samples" className="relative flex min-h-svh items-end overflow-hidden bg-cap text-white">
          <Drift src={wood} />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-cap via-cap/70 to-cap/10" />
          <div className="relative px-[4vw] pt-[30vh] pb-[9vh]">
            <h2 className="max-w-[13ch] text-[clamp(3rem,8vw,8.4rem)] leading-[0.95]">Wear each one for a day.</h2>
            <p className="mt-6 max-w-[42ch] text-xl">Three 2 ml sprays, one of each perfume. The £18 comes off your first bottle.</p>
            <AddSamples />
          </div>
        </section>
      </main>
      <footer className="flex flex-wrap justify-between gap-x-12 gap-y-4 bg-cap px-[4vw] py-10 text-base text-ash">
        <p>Slow Hours is a made-up brand, built to test Moodfirst.</p>
        <p>
          Photos from Unsplash by{" "}
          {credits.map(([name, slug], i) => (
            <span key={slug}>
              <a className="underline underline-offset-4 hover:text-white" href={`https://unsplash.com/photos/${slug}`}>{name}</a>
              {i < credits.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </footer>
    </>
  );
}
