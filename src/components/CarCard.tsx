import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Car } from "@/lib/data/cars";

export function CarCard({ car, index = 0 }: { car: Car; index?: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -12 }}
      className="group bg-carbon rounded-2xl overflow-hidden border border-chrome hover:border-ember/40 hover:ember-glow transition-all"
    >
      <Link to="/fleet/$slug" params={{ slug: car.slug }} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
          <motion.img
            src={car.image}
            alt={car.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-obsidian/80 backdrop-blur-md text-[10px] uppercase tracking-widest text-bone/80 border border-chrome">
            {car.type}
          </div>
        </div>
        <div className="p-6">
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
            {car.brand}
          </p>
          <h3 className="font-display text-xl font-bold mb-3 group-hover:text-ember transition-colors">
            {car.name}
          </h3>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {[car.specs.horsepower, car.specs.zeroSixty, car.specs.topSpeed].map((s) => (
              <span
                key={s}
                className="text-[10px] px-2.5 py-1 rounded-full bg-chrome text-bone/80 uppercase tracking-wider"
              >
                {s}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-chrome">
            <p className="font-display text-lg text-gold">{car.price}</p>
            <span className="text-sm text-ember inline-flex items-center gap-1 group-hover:gap-2 transition-all">
              View Details <ArrowRight className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
