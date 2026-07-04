import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Section } from "@/components/ui/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a consultation with Rashmi Shrestha for AI marketing strategy, automation, content, SEO, and lead generation."
};

export default async function ContactPage({
  searchParams
}: {
  searchParams: Promise<{ submitted?: string }>;
}) {
  const { submitted } = await searchParams;

  return (
    <>
      <Section
        className="bg-slate-50 dark:bg-slate-950"
        eyebrow="Book Consultation"
        title="Let’s build your AI-powered growth plan"
        text="Share your goals, preferred time, and current marketing challenge. Rashmi will follow up with next steps."
      >
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            {submitted === "true" ? (
              <div className="rounded-[8px] bg-emerald-50 p-5 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                Thank you. Your consultation request was submitted successfully.
              </div>
            ) : null}
            {[
              [Mail, "Email", site.email],
              [Phone, "Phone", site.phone],
              [MapPin, "Location", site.location]
            ].map(([Icon, label, value]) => {
              const ContactIcon = Icon as typeof Mail;
              return (
                <div key={label as string} className="glass rounded-[8px] p-6">
                  <ContactIcon className="h-6 w-6 text-electric" />
                  <h2 className="mt-4 font-bold text-ink dark:text-white">{label as string}</h2>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{value as string}</p>
                </div>
              );
            })}
            <div className="rounded-[8px] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-bold text-ink dark:text-white">Google Maps</h2>
              <div className="mt-4 grid aspect-video place-items-center rounded-[8px] bg-slate-100 text-sm font-semibold text-slate-500 dark:bg-slate-950 dark:text-slate-400">
                Sinamangal, Kathmandu, Nepal
              </div>
            </div>
          </div>
          <div className="scroll-mt-28">
            <ContactForm />
          </div>
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Before you book">
        <div className="mx-auto grid max-w-3xl gap-4">
          {[
            "What happens after I submit the form?",
            "Can I request a consultation for a specific service?",
            "Do you work with early-stage businesses?"
          ].map((question) => (
            <details key={question} className="rounded-[8px] border border-slate-200 p-5 dark:border-slate-800">
              <summary className="cursor-pointer font-bold text-ink dark:text-white">{question}</summary>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">Yes. The form gives enough context to recommend a useful next step and keep the first conversation focused.</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
