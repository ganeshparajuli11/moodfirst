"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function AddSamples() {
  const [count, setCount] = useState(0);
  return (
    <div className="mt-8 flex flex-wrap items-center gap-5">
      <Button className="h-auto rounded-none bg-sun px-7 py-4 text-lg text-cap hover:bg-white" onClick={() => setCount((c) => c + 1)}>
        Add the sample set, £18
      </Button>
      <p aria-live="polite">{count > 0 && `${count} in your bag`}</p>
    </div>
  );
}
