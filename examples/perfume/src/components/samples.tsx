"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Samples() {
  const [count, setCount] = useState(0);
  return (
    <section id="samples" className="grid gap-10 bg-bergamot px-[4vw] py-24 text-ink md:grid-cols-[3fr_2fr] md:items-end md:py-36">
      <h2 className="text-[clamp(2.6rem,6.5vw,6rem)] leading-[0.97]">Wear all three for a day each. Then choose.</h2>
      <div>
        <p className="max-w-[38ch]">Three 2 ml sprays, enough for about a week. The £18 comes off your first bottle.</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <Button className="h-14 px-6 text-lg" onClick={() => setCount((c) => c + 1)}>Add sample set, £18</Button>
          <p aria-live="polite">{count > 0 && `${count} in your bag`}</p>
        </div>
      </div>
    </section>
  );
}
