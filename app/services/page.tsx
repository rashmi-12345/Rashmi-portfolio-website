import type { Metadata } from "next";
import { ServiceCard } from "@/components/cards/service-card";
import { Section } from "@/components/ui/section";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "AI marketing strategy, automation, content, SEO, paid ads, analytics, consulting, and personal branding services."
};

export default function ServicesPage() {
  return (
    <Section
      className="bg-slate-50 dark:bg-slate-950"
      eyebrow="Services"
      title="Marketing services built for smarter growth"
      text="Explore practical, AI-powered consulting services that improve strategy, execution, and measurement."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
      </div>
    </Section>
  );
}
