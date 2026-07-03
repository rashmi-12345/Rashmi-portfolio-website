import { ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  text,
  children,
  className = ""
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`px-6 py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl">
        {title ? (
          <div className="mx-auto mb-12 max-w-3xl text-center">
            {eyebrow ? <p className="text-sm font-bold uppercase tracking-[0.18em] text-electric">{eyebrow}</p> : null}
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink dark:text-white sm:text-5xl">{title}</h2>
            {text ? <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">{text}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
