import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  asChild?: boolean;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const styles = {
  primary:
    "bg-gradient-to-r from-indigoDeep via-electric to-violet-500 text-white shadow-glow hover:shadow-premium",
  secondary:
    "border border-slate-200 bg-white text-ink hover:border-electric hover:text-electric dark:border-slate-700 dark:bg-slate-900 dark:text-white",
  ghost: "text-ink hover:bg-slate-100 dark:text-white dark:hover:bg-white/10"
};

export function Button({ href, asChild, children, variant = "primary", className = "", ...props }: ButtonProps) {
  const base =
    "focus-ring group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300";
  const classes = `${base} ${styles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
    );
  }

  if (asChild) {
    return <span className={classes}>{children}</span>;
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
