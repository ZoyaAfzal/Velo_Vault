import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Brand } from "@/lib/data/brands";

export function BrandCard({ brand, modelCount }: { brand: Brand; modelCount?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03 }}
      className="group relative bg-carbon rounded-2xl overflow-hidden border border-chrome hover:border-ember/50 transition-all"
    >
      <Link
        to="/brands/$brand"
        params={{ brand: brand.slug }}
        className="block aspect-[4/5] relative"
      >
        <img
          src={brand.image}
          alt={brand.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="text-[10px] uppercase tracking-widest text-ember mb-2">
            {modelCount ? `${modelCount} Models` : "Premium Partner"}
          </p>
          <h3 className="font-display text-2xl font-bold mb-2 group-hover:translate-y-[-4px] transition-transform">
            {brand.name}
          </h3>
          <span className="text-sm text-bone/80 inline-flex items-center gap-1">
            Explore Models <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
          <div className="absolute bottom-0 left-0 h-0.5 bg-ember w-0 group-hover:w-full transition-all duration-500" />
        </div>
      </Link>
    </motion.div>
  );
}
