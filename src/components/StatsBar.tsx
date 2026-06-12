import { motion } from "framer-motion";
import { AnimatedCounter } from "./AnimatedCounter";

const stats = [
  { value: 500, suffix: "+", label: "Vehicles", color: "text-ember" },
  { value: 12, suffix: "", label: "Years Experience", color: "text-gold" },
  { value: 2000, suffix: "+", label: "Happy Clients", color: "text-ember" },
  { value: 15, suffix: "", label: "Specialists", color: "text-gold" },
];

export function StatsBar() {
  return (
    <section className="bg-carbon border-y border-chrome">
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="text-center"
          >
            <p className={`font-display text-5xl md:text-6xl font-bold ${s.color}`}>
              <AnimatedCounter to={s.value} suffix={s.suffix} />
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-widest mt-2">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
