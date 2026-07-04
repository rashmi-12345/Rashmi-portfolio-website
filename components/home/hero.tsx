import Link from "next/link";
import { ArrowRight, BrainCircuit, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionDiv } from "@/components/ui/animated";
import { consultationHref } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-6 pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(29,124,255,0.2),transparent_32%),radial-gradient(circle_at_82%_10%,rgba(139,92,246,0.18),transparent_28%),linear-gradient(180deg,#070b16,#0b0f19_58%,#111827)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="inline-flex rounded-full border border-electric/20 bg-electric/10 px-4 py-2 text-sm font-bold text-electric">
            AI Marketing Expert & Consultant
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-black tracking-tight text-ink dark:text-white sm:text-6xl lg:text-7xl">
            Helping Businesses Grow Faster with <span className="gradient-text">AI-Powered Marketing</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            I help businesses automate marketing, generate quality leads, optimize campaigns, and scale using AI-powered strategies.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={consultationHref}>Book Consultation</Button>
            <Button href="/services" variant="secondary">Explore Services</Button>
          </div>
        </div>

        <MotionDiv
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto aspect-square w-full max-w-[560px]"
        >
          <div className="absolute inset-6 rounded-full bg-gradient-to-br from-electric/25 via-violet-500/20 to-indigoDeep/20 blur-3xl" />
          <div className="glass absolute inset-8 rounded-full" />
          <div className="absolute inset-20 rounded-full border border-dashed border-electric/40" />
          <div className="absolute left-1/2 top-1/2 grid h-36 w-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-indigoDeep to-electric text-white shadow-glow">
            <BrainCircuit className="h-16 w-16" aria-hidden="true" />
          </div>
          {[
            { Icon: Sparkles, label: "Content AI", className: "left-6 top-24" },
            { Icon: Zap, label: "Automation", className: "right-3 top-40" },
            { Icon: ArrowRight, label: "Leads", className: "bottom-20 left-16" }
          ].map(({ Icon, label, className }) => (
            <Link
              key={label}
              href={consultationHref}
              className={`glass absolute ${className} animate-float rounded-[8px] px-4 py-3 text-sm font-bold text-ink transition hover:-translate-y-1 dark:text-white`}
            >
              <span className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-electric" />
                {label}
              </span>
            </Link>
          ))}
        </MotionDiv>
      </div>
    </section>
  );
}
