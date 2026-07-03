import type { Metadata } from "next";
import { Search } from "lucide-react";
import { BlogCard } from "@/components/cards/blog-card";
import { Section } from "@/components/ui/section";
import { posts } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "AI marketing articles on strategy, automation, content, lead generation, and analytics."
};

export default function BlogPage() {
  return (
    <Section
      className="bg-slate-50 dark:bg-slate-950"
      eyebrow="Blog"
      title="AI marketing insights for practical growth"
      text="Helpful articles for business owners and teams who want marketing that is simpler, smarter, and more measurable."
    >
      <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_280px]">
        <label className="relative block">
          <span className="sr-only">Search blog posts</span>
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input className="focus-ring w-full rounded-full border border-slate-200 bg-white py-4 pl-12 pr-5 dark:border-slate-700 dark:bg-slate-900" placeholder="Search articles" />
        </label>
        <select className="focus-ring rounded-full border border-slate-200 bg-white px-5 py-4 dark:border-slate-700 dark:bg-slate-900" aria-label="Filter by category">
          <option>All categories</option>
          <option>AI Strategy</option>
          <option>Automation</option>
          <option>Content</option>
        </select>
      </div>

      <article className="mb-8 grid overflow-hidden rounded-[8px] border border-slate-200 bg-white shadow-premium lg:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
        <div className="bg-gradient-to-br from-indigoDeep via-electric to-violet-500 p-8 text-white sm:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/75">Featured Article</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">{posts[0].title}</h2>
          <p className="mt-4 leading-7 text-white/85">{posts[0].excerpt}</p>
        </div>
        <div className="p-8">
          <h3 className="font-bold text-ink dark:text-white">Categories</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {["AI Strategy", "Automation", "Content", "SEO", "Analytics"].map((category) => (
              <span key={category} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-200">{category}</span>
            ))}
          </div>
          <div className="mt-8 rounded-[8px] bg-slate-50 p-5 dark:bg-slate-950">
            <h3 className="font-bold text-ink dark:text-white">Newsletter</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Get practical AI marketing ideas in your inbox.</p>
            <input className="focus-ring mt-4 w-full rounded-full border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900" placeholder="Email address" />
          </div>
        </div>
      </article>

      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
      </div>
      <div className="mt-10 flex justify-center gap-2">
        {[1, 2, 3].map((page) => <button key={page} className="focus-ring h-10 w-10 rounded-full border border-slate-200 font-bold dark:border-slate-700">{page}</button>)}
      </div>
    </Section>
  );
}
