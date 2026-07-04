"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { consultationHref, navItems } from "@/lib/site";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const enabled = saved ? saved === "dark" : true;
    document.documentElement.classList.toggle("dark", enabled);
    setDark(enabled);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/82 backdrop-blur-xl dark:border-white/10 dark:bg-charcoal/82">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6" aria-label="Primary navigation">
        <Link href="/" className="focus-ring flex items-center rounded-full" aria-label="Rashmi Shrestha home">
          <video
            src="/rashmi-logo.mp4"
            className="h-14 w-auto rounded-full object-contain"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Rashmi Shrestha logo"
          />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-full text-sm font-semibold text-slate-600 transition hover:text-electric dark:text-slate-300"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-electric hover:text-electric dark:border-slate-700 dark:text-slate-300"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Button href={consultationHref}>Book Consultation</Button>
        </div>

        <button
          type="button"
          className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-slate-200 lg:hidden dark:border-slate-700"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-6 py-5 shadow-lg lg:hidden dark:border-slate-800 dark:bg-charcoal">
          <div className="mx-auto grid max-w-7xl gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-[8px] px-4 py-3 font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-[8px] px-4 py-3 text-left font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
            >
              {dark ? "Light Mode" : "Dark Mode"}
            </button>
            <Button href={consultationHref} className="mt-2 w-full">
              Book Consultation
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
