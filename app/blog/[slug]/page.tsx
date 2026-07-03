import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Facebook, Linkedin, MessageCircle, Twitter } from "lucide-react";
import { BlogCard } from "@/components/cards/blog-card";
import { Section } from "@/components/ui/section";
import { posts, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, alternates: { canonical: `/blog/${post.slug}` } };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  const related = posts.filter((item) => item.slug !== post.slug);

  return (
    <>
      <article>
        <Section className="bg-slate-50 dark:bg-slate-950">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-electric">{post.category} • {post.readTime}</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-ink dark:text-white sm:text-6xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">By {site.name} • {new Date(post.date).toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric" })}</p>
          </div>
        </Section>

        <div className="mx-auto max-w-5xl px-6">
          <div className="relative -mt-10 aspect-[16/8] overflow-hidden rounded-[8px] shadow-premium">
            <Image src={post.image} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>

        <Section>
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_220px]">
            <div className="prose prose-slate max-w-none dark:prose-invert">
              <p>{post.excerpt}</p>
              <h2>Start with the business goal</h2>
              <p>AI works best when it supports a clear growth target. Before choosing a tool, define the audience, offer, conversion path, and success metric.</p>
              <h2>Build a repeatable workflow</h2>
              <p>Create a simple process for research, drafting, review, publishing, and measurement. This keeps AI output consistent with the brand and useful for the customer.</p>
              <h2>Improve with data</h2>
              <p>Review traffic, lead quality, conversion rates, and sales feedback. The best campaigns are shaped by learning loops, not one-time guesses.</p>
            </div>
            <aside>
              <h2 className="font-bold text-ink dark:text-white">Share</h2>
              <div className="mt-4 flex gap-3 lg:flex-col">
                {[Linkedin, Twitter, Facebook, MessageCircle].map((Icon, index) => (
                  <button key={index} className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-slate-600 hover:text-electric dark:border-slate-700 dark:text-slate-300" aria-label="Share article">
                    <Icon className="h-5 w-5" />
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </Section>
      </article>

      <Section className="bg-slate-50 dark:bg-slate-950" eyebrow="Related Posts" title="Keep learning">
        <div className="grid gap-6 md:grid-cols-2">
          {related.map((item) => <BlogCard key={item.slug} post={item} />)}
        </div>
        <div className="mx-auto mt-10 max-w-3xl rounded-[8px] border border-dashed border-slate-300 p-6 text-center text-slate-600 dark:border-slate-700 dark:text-slate-300">
          Comments placeholder for future community discussion.
        </div>
      </Section>
    </>
  );
}
