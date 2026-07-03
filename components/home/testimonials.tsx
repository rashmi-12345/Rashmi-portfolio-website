"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/site";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const item = testimonials[active];

  return (
    <div className="mx-auto max-w-4xl text-center">
      <div className="glass rounded-[8px] p-8 sm:p-12">
        <Quote className="mx-auto h-10 w-10 text-electric" aria-hidden="true" />
        <p className="mt-6 text-2xl font-semibold leading-10 text-ink dark:text-white">“{item.quote}”</p>
        <p className="mt-6 font-bold text-ink dark:text-white">{item.name}</p>
        <p className="text-slate-500 dark:text-slate-400">{item.role}</p>
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <button className="focus-ring rounded-full border border-slate-200 p-3 dark:border-slate-700" aria-label="Previous testimonial" onClick={() => setActive((active + testimonials.length - 1) % testimonials.length)}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button className="focus-ring rounded-full border border-slate-200 p-3 dark:border-slate-700" aria-label="Next testimonial" onClick={() => setActive((active + 1) % testimonials.length)}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
