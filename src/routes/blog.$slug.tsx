import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { motion, useScroll } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { BlogCard } from "@/components/BlogCard";
import { getPost, getRelatedPosts } from "@/lib/data/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} — VeloVault Blog` },
          { name: "description", content: loaderData.post.excerpt },
          { property: "og:title", content: loaderData.post.title },
          { property: "og:description", content: loaderData.post.excerpt },
          { property: "og:image", content: loaderData.post.image },
          { name: "twitter:image", content: loaderData.post.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="pt-40 pb-20 text-center">
      <h1 className="font-display text-4xl">Article not found</h1>
      <Link to="/blog" className="text-ember mt-4 inline-block">
        ← Back to Blog
      </Link>
    </div>
  ),
  component: BlogPost,
});

function BlogPost() {
  const { post } = Route.useLoaderData();
  const router = useRouter();
  const related = getRelatedPosts(post.slug);
  const { scrollYProgress } = useScroll();

  return (
    <>
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-ember origin-left z-50"
      />

      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={post.image} alt={post.title} className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/80 to-obsidian" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6">
          <button
            onClick={() => router.history.back()}
            className="group inline-flex items-center gap-2 text-muted-foreground hover:text-ember mb-6"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> Back
          </button>
          <span className="inline-block px-3 py-1 rounded-full bg-ember text-ember-foreground text-[10px] uppercase tracking-widest font-medium mb-4">
            {post.category}
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-extrabold text-balance leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-muted-foreground">
            By {post.author} · {post.date}
          </p>
        </div>
      </section>

      <article className="pb-20">
        <div className="mx-auto max-w-3xl px-6">
          <img
            src={post.image}
            alt={post.title}
            className="w-full aspect-[16/9] object-cover rounded-2xl border border-chrome mb-10"
          />
          <div className="prose prose-invert max-w-none text-bone/90 text-lg leading-relaxed space-y-6">
            {post.content.split("\n\n").map((p: string, i: number) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </article>

      <section className="py-16 border-t border-chrome bg-carbon/50">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-bold mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
