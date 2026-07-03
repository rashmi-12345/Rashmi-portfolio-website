import Link from "next/link";
import { Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { navItems, services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-6 py-14 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <h2 className="text-2xl font-black text-ink dark:text-white">Rashmi Shrestha</h2>
          <p className="mt-3 max-w-sm leading-7 text-slate-600 dark:text-slate-300">
            AI marketing consulting for businesses that want clearer strategy, smarter automation, and better leads.
          </p>
          <div className="mt-6 flex gap-3">
            {[Linkedin, Send, Mail].map((Icon, index) => (
              <a
                key={index}
                href={index === 2 ? `mailto:${site.email}` : "#"}
                aria-label="Social profile"
                className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-electric hover:text-electric dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-ink dark:text-white">Quick Links</h3>
          <ul className="mt-4 space-y-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-slate-600 hover:text-electric dark:text-slate-300">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-ink dark:text-white">Services</h3>
          <ul className="mt-4 space-y-3">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="text-slate-600 hover:text-electric dark:text-slate-300">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-ink dark:text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-slate-600 dark:text-slate-300">
            <li className="flex gap-3"><Mail className="mt-1 h-4 w-4 text-electric" /> {site.email}</li>
            <li className="flex gap-3"><Phone className="mt-1 h-4 w-4 text-electric" /> {site.phone}</li>
            <li className="flex gap-3"><MapPin className="mt-1 h-4 w-4 text-electric" /> {site.location}</li>
          </ul>
          <form className="mt-6 flex gap-2" aria-label="Newsletter signup">
            <input className="focus-ring min-w-0 flex-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm dark:border-slate-700 dark:bg-slate-900" placeholder="Email for updates" type="email" />
            <button className="focus-ring rounded-full bg-electric px-4 py-2 text-sm font-bold text-white">Join</button>
          </form>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800">
        © {new Date().getFullYear()} Rashmi Shrestha. All rights reserved.
      </div>
    </footer>
  );
}
