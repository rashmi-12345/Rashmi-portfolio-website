import Image from "next/image";
import Link from "next/link";
import { posts } from "@/lib/site";

type Post = (typeof posts)[number];

export function BlogCard({ post }: { post: Post }) {
  return (
    <article className="overflow-hidden rounded-[8px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-premium dark:border-slate-800 dark:bg-slate-900">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative aspect-[16/10]">
          <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
        </div>
        <div className="p-6">
          <p className="text-sm font-semibold text-electric">{post.category} • {post.readTime}</p>
          <h3 className="mt-3 text-xl font-bold text-ink dark:text-white">{post.title}</h3>
          <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{post.excerpt}</p>
        </div>
      </Link>
    </article>
  );
}
