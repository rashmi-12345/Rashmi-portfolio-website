import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-electric">404</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">This page is still being shaped.</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-300">
        Let&apos;s get you back to Rashmi&apos;s AI marketing expertise.
      </p>
      <Button href="/" className="mt-8">Back to Home</Button>
    </section>
  );
}
