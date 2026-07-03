import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/site";

type Service = (typeof services)[number];

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group glass block rounded-[8px] p-6 transition duration-300 hover:-translate-y-1 hover:border-electric/50"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="rounded-2xl bg-electric/10 p-3 text-electric">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <ArrowUpRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric" />
      </div>
      <h3 className="mt-6 text-xl font-bold text-ink dark:text-white">{service.title}</h3>
      <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{service.description}</p>
      <ul className="mt-5 space-y-2 text-sm text-slate-500 dark:text-slate-400">
        {service.benefits.map((benefit) => (
          <li key={benefit} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-electric" />
            {benefit}
          </li>
        ))}
      </ul>
    </Link>
  );
}
