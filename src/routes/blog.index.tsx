import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BlogCard } from "@/components/BlogCard";
import { blog } from "@/lib/data/blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — VeloVault" },
      {
        name: "description",
        content: "Reviews, guides, and stories from the driver's seat — by VeloVault.",
      },
      { property: "og:title", content: "Blog — VeloVault" },
      { property: "og:description", content: "Reviews and stories from the driver's seat." },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [featured, ...rest] = blog;
  return (
    <>
      <PageHero
        title="From the Driver's Seat"
        subtitle="Stories, reviews, and field notes from the people who live behind the wheel."
        image="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1920&q=80&auto=format&fit=crop"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <Link
              to="/blog/$slug"
              params={{ slug: featured.slug }}
              className="group block rounded-2xl overflow-hidden border border-chrome hover:border-ember/40 transition-all grid md:grid-cols-2"
            >
              <div className="aspect-[16/10] md:aspect-auto relative overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 md:p-12 bg-carbon flex flex-col justify-center">
                <span className="self-start px-3 py-1 rounded-full bg-ember text-ember-foreground text-[10px] uppercase tracking-widest font-medium mb-4">
                  Featured · {featured.category}
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 group-hover:text-ember transition-colors">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground mb-6">{featured.excerpt}</p>
                <span className="text-ember inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Article <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
