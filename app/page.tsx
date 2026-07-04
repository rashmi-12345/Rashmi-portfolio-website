import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { BlogCard } from "@/components/cards/blog-card";
import { ServiceCard } from "@/components/cards/service-card";
import { Hero } from "@/components/home/hero";
import { Testimonials } from "@/components/home/testimonials";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/animated";
import { Section } from "@/components/ui/section";
import { consultationHref, expertise, posts, reasons, services } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />

      <Section>
        <div className="grid gap-4 md:grid-cols-4">
          {expertise.map((item) => (
            <Reveal key={item.label}>
              <div className="glass rounded-[8px] p-6 text-center">
                <p className="text-4xl font-black gradient-text">{item.value}</p>
                <h2 className="mt-2 font-bold text-ink dark:text-white">{item.label}</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-950">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] shadow-premium">
            <Image
              src="/1783093430093 (1).png"
              alt="Rashmi Shrestha"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-electric">About Rashmi</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink dark:text-white sm:text-5xl">
              Practical AI marketing for real business growth.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Rashmi helps businesses use AI with clarity: better messaging, faster campaign execution, stronger lead systems, and reporting that makes decisions easier.
            </p>
            <Button href="/about" className="mt-8">Read More</Button>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Services"
        title="AI-powered marketing support for every growth stage"
        text="Choose focused consulting, done-with-you systems, or a full strategy roadmap."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 8).map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-950" eyebrow="Why Work With Me" title="Clear strategy, thoughtful AI, measurable progress">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div key={reason.title} className="rounded-[8px] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <Icon className="h-7 w-7 text-electric" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold text-ink dark:text-white">{reason.title}</h3>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{reason.text}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section eyebrow="Testimonials" title="Trusted by growth-minded teams">
        <Testimonials />
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-950" eyebrow="Latest Blogs" title="Simple ideas for smarter marketing">
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </div>
      </Section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[8px] bg-gradient-to-r from-indigoDeep via-electric to-violet-500 p-8 text-white shadow-glow sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="text-3xl font-black tracking-tight sm:text-5xl">Ready to Grow with AI?</h2>
              <p className="mt-4 max-w-2xl text-lg text-white/85">Book your consultation today and leave with a clearer path for leads, content, automation, and growth.</p>
              <div className="mt-6 grid gap-2 text-sm font-semibold sm:grid-cols-3">
                {["Friendly guidance", "Practical roadmap", "Actionable next steps"].map((item) => (
                  <span key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> {item}</span>
                ))}
              </div>
            </div>
            <Link href={consultationHref} className="focus-ring rounded-full bg-white px-6 py-3 text-center font-bold text-indigoDeep transition hover:shadow-premium">
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
