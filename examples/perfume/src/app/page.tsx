import { Day } from "@/components/day";
import { HourAxis, HourChart } from "@/components/hour-chart";
import { Samples } from "@/components/samples";
import { scents } from "@/lib/scents";

export default function Home() {
  return (
    <>
      <header className="flex justify-between px-[4vw] py-6">
        <span className="font-semibold">Slow Hours</span>
        <nav aria-label="Main" className="flex gap-6">
          <a href="#scents" className="hover:opacity-60">Scents</a>
          <a href="#samples" className="hover:opacity-60">Samples</a>
        </nav>
      </header>
      <main>
        <section className="flex min-h-[calc(100svh-76px)] flex-col justify-between">
          <div className="grid gap-8 px-[4vw] pt-[5vh] md:grid-cols-[2fr_1fr] md:items-end">
            <h1 className="text-[clamp(2.9rem,7.4vw,7.2rem)] leading-[0.95]">Smell it at nine. Smell it again at five.</h1>
            <div>
              <p className="max-w-[38ch]">Perfume changes all day. We draw what each one does, hour by hour, so you can choose before you smell it.</p>
              <a href="#samples" className="mt-6 inline-block rounded-sm bg-ink px-6 py-4 text-paper hover:opacity-85">See the sample set</a>
            </div>
          </div>
          <HourChart scent={scents[0]} className="draw mt-10 block h-[42svh] w-full" />
        </section>
        <Day />
        <section id="scents" className="pt-24 md:pt-36">
          <h2 className="px-[4vw] pb-12 text-[clamp(2.2rem,4.5vw,4.2rem)] leading-none">Three scents, on the same clock</h2>
          {scents.map((s) => (
            <article key={s.name} className="border-t pt-8">
              <div className="grid gap-x-8 gap-y-3 px-[4vw] md:grid-cols-[1.2fr_1.4fr_1fr]">
                <h3 className="text-4xl leading-none md:text-5xl">{s.name}</h3>
                <p className="max-w-[38ch]">{s.line}</p>
                <p className="md:text-right">{s.lasts}</p>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-1 px-[4vw] pt-6 text-base">
                {s.notes.map((n) => (
                  <li key={n.name} className="flex items-center gap-2">
                    <span aria-hidden className="size-3.5 rounded-sm" style={{ background: n.colour }} />
                    {n.name}
                  </li>
                ))}
              </ul>
              <HourChart scent={s} className="mt-4 block h-36 w-full md:h-52" />
            </article>
          ))}
          <HourAxis />
        </section>
        <div className="pt-20"><Samples /></div>
      </main>
      <footer className="flex flex-wrap justify-between gap-4 px-[4vw] py-10 text-base text-moss">
        <span>Slow Hours</span>
        <span>A made-up brand, built to test Moodfirst</span>
      </footer>
    </>
  );
}
