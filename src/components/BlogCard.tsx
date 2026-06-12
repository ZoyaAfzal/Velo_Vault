import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/lib/data/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group bg-carbon rounded-2xl overflow-hidden border border-chrome hover:border-ember/40 transition-all"
    >
      <Link to="/blog/$slug" params={{ slug: post.slug }} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ember text-ember-foreground text-[10px] uppercase tracking-widest font-medium">
            {post.category}
          </span>
        </div>
        <div className="p-6">
          <p className="text-xs text-muted-foreground mb-2">
            {post.date} · {post.author}
          </p>
          <h3 className="font-display text-xl font-bold mb-3 group-hover:text-ember transition-colors">
            {post.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{post.excerpt}</p>
          <span className="text-sm text-ember inline-flex items-center gap-1 group-hover:gap-2 transition-all">
            Read Article <ArrowRight className="size-4" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
