import type { Metadata } from "next";
import Image from "next/image";
import { Award, Compass, HeartHandshake, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { consultationHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Rashmi Shrestha, an AI marketing expert and consultant based in Kathmandu, Nepal."
};

export default function AboutPage() {
  const values = [
    ["Clarity", "Make marketing easier to understand and execute."],
    ["Usefulness", "Choose AI workflows that solve real business problems."],
    ["Trust", "Communicate honestly and keep decisions transparent."],
    ["Momentum", "Build systems that keep improving after launch."]
  ];

  return (
    <>
      <Section className="bg-slate-50 dark:bg-slate-950">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[8px] shadow-premium">
            <Image src="/1783093430093 (1).png" alt="Rashmi Shrestha" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-center" priority />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-electric">About Rashmi</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-ink dark:text-white sm:text-6xl">Marketing expertise with an AI-first mindset.</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Rashmi Shrestha helps businesses in Nepal and beyond use AI to sharpen strategy, automate repetitive work, create better content, and turn marketing activity into measurable growth.
            </p>
            <Button href={consultationHref} className="mt-8">Book Consultation</Button>
          </div>
        </div>
      </Section>

      <Section eyebrow="Mission & Vision" title="Helping businesses market with confidence">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            [Compass, "Mission", "To make AI-powered marketing simple, ethical, and useful for growth-focused businesses."],
            [Lightbulb, "Vision", "A future where small and growing businesses can compete with smarter systems, clearer messaging, and better decisions."]
          ].map(([Icon, title, text]) => {
            const ValueIcon = Icon as typeof Compass;
            return <div key={title as string} className="glass rounded-[8px] p-8"><ValueIcon className="h-8 w-8 text-electric" /><h2 className="mt-5 text-2xl font-bold">{title as string}</h2><p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{text as string}</p></div>;
          })}
        </div>
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-950" eyebrow="Journey" title="Built around strategy, creativity, and systems">
        <div className="mx-auto max-w-3xl space-y-5">
          {["Started with content and campaign strategy", "Expanded into automation, SEO, and analytics", "Focused on AI consulting for modern growth teams"].map((item, index) => (
            <div key={item} className="rounded-[8px] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-bold text-electric">Step {index + 1}</p>
              <h3 className="mt-2 text-xl font-bold text-ink dark:text-white">{item}</h3>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Core Values" title="Friendly, focused, and practical">
        <div className="grid gap-5 md:grid-cols-4">
          {values.map(([title, text]) => (
            <div key={title} className="rounded-[8px] border border-slate-200 p-6 dark:border-slate-800">
              <HeartHandshake className="h-7 w-7 text-electric" />
              <h3 className="mt-4 font-bold text-ink dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-950" eyebrow="Skills & Certifications" title="A modern marketing toolkit">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["AI strategy", "Marketing automation", "SEO", "Analytics", "Paid campaigns", "Content systems", "Prompt design", "Lead generation"].map((skill) => (
            <div key={skill} className="flex items-center gap-3 rounded-[8px] bg-white p-4 font-semibold dark:bg-slate-900">
              <Award className="h-5 w-5 text-electric" /> {skill}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
