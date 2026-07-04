import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { ServiceCard } from "@/components/cards/service-card";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { consultationHref, services } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` }
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const Icon = service.icon;
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <Section className="bg-slate-50 dark:bg-slate-950">
        <div className="mx-auto max-w-4xl text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-electric/10 text-electric"><Icon className="h-8 w-8" /></span>
          <h1 className="mt-6 text-4xl font-black tracking-tight text-ink dark:text-white sm:text-6xl">{service.title}</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">{service.description}</p>
          <Button href={consultationHref} className="mt-8">Book Consultation</Button>
        </div>
      </Section>

      <Section eyebrow="What It Solves" title="Move from scattered effort to a focused growth system">
        <div className="grid gap-5 md:grid-cols-3">
          {service.problems.map((item) => <Info key={item} text={item} />)}
        </div>
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-950" eyebrow="Benefits" title="What you can expect">
        <div className="grid gap-5 md:grid-cols-3">
          {service.benefits.map((item) => <Info key={item} text={item} />)}
        </div>
      </Section>

      <Section eyebrow="Process" title="A clear path from audit to optimization">
        <div className="grid gap-5 md:grid-cols-4">
          {service.process.map((step, index) => (
            <div key={step} className="rounded-[8px] border border-slate-200 p-6 dark:border-slate-800">
              <p className="text-sm font-black text-electric">0{index + 1}</p>
              <h2 className="mt-3 font-bold text-ink dark:text-white">{step}</h2>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-950" eyebrow="Technologies" title="Tools selected for your actual workflow">
        <div className="flex flex-wrap justify-center gap-3">
          {service.technologies.map((tool) => <span key={tool} className="rounded-full border border-slate-200 bg-white px-5 py-3 font-semibold dark:border-slate-700 dark:bg-slate-900">{tool}</span>)}
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Common questions">
        <div className="mx-auto grid max-w-3xl gap-4">
          {["How soon can we start?", "Do you work with existing tools?", "Can this fit a smaller budget?"].map((question) => (
            <details key={question} className="rounded-[8px] border border-slate-200 p-5 dark:border-slate-800">
              <summary className="cursor-pointer font-bold text-ink dark:text-white">{question}</summary>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">Yes. The consultation starts by understanding your current stage, tools, and goals so the plan feels realistic.</p>
            </details>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-950" eyebrow="Related Services" title="You may also need">
        <div className="grid gap-5 md:grid-cols-3">
          {related.map((item) => <ServiceCard key={item.slug} service={item} />)}
        </div>
      </Section>
    </>
  );
}

function Info({ text }: { text: string }) {
  return <div className="glass rounded-[8px] p-6"><CheckCircle2 className="h-6 w-6 text-electric" /><p className="mt-4 font-semibold text-ink dark:text-white">{text}</p></div>;
}
