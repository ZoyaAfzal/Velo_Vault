import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Play,
  Shield,
  Sparkles,
  Tag,
  Heart,
  ArrowUpRight,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cars, carTypes } from "@/lib/data/cars";
import { brands, marqueeBrands } from "@/lib/data/brands";
import { blog } from "@/lib/data/blog";
import { CarCard } from "@/components/CarCard";
import { BrandCard } from "@/components/BrandCard";
import { BlogCard } from "@/components/BlogCard";
import { StatsBar } from "@/components/StatsBar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VeloVault - Drive the Extraordinary" },
      {
        name: "description",
        content:
          "Explore VeloVault's curated fleet of supercars, luxury vehicles, and rare collector machines. Book a test drive today.",
      },
      { property: "og:title", content: "VeloVault — Drive the Extraordinary" },
      {
        property: "og:description",
        content: "A curated vault of the world's finest performance and luxury machines.",
      },
    ],
  }),
  component: HomePage,
});

const heroWords = ["Drive", "What", "Others", "Only", "Dream", "Of"];

function HomePage() {
  const [filter, setFilter] = useState<string>("All");
  const filtered = filter === "All" ? cars : cars.filter((c) => c.type === filter);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/5063634/pexels-photo-5063634.jpeg?w=1920&q=80&auto=format&fit=crop"
            alt="Sleek supercar at night"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-32 w-full">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-ember/40 bg-ember/10 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
            </span>
            <span className="text-xs uppercase tracking-widest text-bone">
              New Arrivals Available
            </span>
          </motion.div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.95] text-balance max-w-5xl">
            {heroWords.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.15 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block mr-3"
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-6 text-xl md:text-2xl font-display font-light italic text-ember max-w-xl"
          >
            A vault of the world's most extraordinary machines.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button asChild variant="ember" size="xl">
              <Link to="/fleet">
                Explore Fleet <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              variant="emberGhost"
              size="xl"
              onClick={() => toast.info("VeloVault: The Film", { description: "Coming soon to your screen." })}
            >
              <Play className="size-4" /> Watch Film
            </Button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-bone/60"
        >
          <ChevronDown className="size-6" />
        </motion.div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-chrome bg-obsidian py-10 overflow-hidden marquee-mask">
        <motion.div
          className="flex gap-16 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...marqueeBrands, ...marqueeBrands].map((b, i) => (
            <span
              key={i}
              className="font-display text-3xl md:text-4xl font-bold text-bone/30 hover:text-bone transition-colors"
            >
              {b}
            </span>
          ))}
        </motion.div>
      </section>

      {/* FEATURED CARS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-ember uppercase tracking-widest text-xs mb-3">
                Curated Selection
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold max-w-xl text-balance">
                Handpicked for the Extraordinary
              </h2>
            </div>
            <Tabs value={filter} onValueChange={setFilter}>
              <TabsList className="bg-carbon border border-chrome">
                {carTypes.map((t) => (
                  <TabsTrigger
                    key={t}
                    value={t}
                    className="data-[state=active]:bg-ember data-[state=active]:text-ember-foreground"
                  >
                    {t}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car, i) => (
              <CarCard key={car.slug} car={car} index={i} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="emberGhost" size="lg">
              <Link to="/fleet">
                View Full Fleet <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <StatsBar />

      {/* WHY VELOVAULT */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-ember/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-ember uppercase tracking-widest text-xs mb-3">Why VeloVault</p>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-balance leading-[1.05]">
              More Than a <span className="text-ember">Dealership.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-md">
              We don't sell cars. We hand-select machines that deserve to be driven by people who
              understand them. Every key handed over is a promise kept.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { Icon: Sparkles, title: "Excellence", desc: "Only the finest in every category." },
              { Icon: Shield, title: "Reliability", desc: "Certified pre-purchase inspections." },
              { Icon: Tag, title: "Affordability", desc: "Bespoke finance & lease options." },
              { Icon: Heart, title: "Loyalty", desc: "A members-club, not a transaction." },
            ].map(({ Icon, title, desc }) => (
              <motion.div
                key={title}
                whileHover={{ y: -6 }}
                className="group p-6 rounded-2xl bg-carbon border border-chrome hover:border-ember transition-all"
              >
                <motion.div
                  whileHover={{ rotate: 10 }}
                  className="grid place-items-center h-12 w-12 rounded-full bg-ember/10 text-ember mb-4"
                >
                  <Icon className="size-5" />
                </motion.div>
                <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="py-24 bg-carbon/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-14">
            <p className="text-ember uppercase tracking-widest text-xs mb-3">Marques</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Our Premium Partners</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {brands.slice(0, 4).map((b) => (
              <BrandCard key={b.slug} brand={b} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* BLOG */}
      <section className="py-24 bg-carbon/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <p className="text-ember uppercase tracking-widest text-xs mb-3">
                From the Driver's Seat
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold">
                Latest News &amp; Reviews
              </h2>
            </div>
            <Button asChild variant="emberGhost" size="default">
              <Link to="/blog">All Articles</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blog.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ember/30 via-obsidian to-obsidian" />
        <div className="absolute inset-0">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1 w-1 rounded-full bg-ember"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
              }}
              animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.5, 1] }}
              transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display text-5xl md:text-7xl font-extrabold text-balance leading-tight">
            Your Next Car <br />
            <span className="text-ember">is Waiting</span>
          </h2>
          <p className="mt-6 text-lg text-bone/80 max-w-xl mx-auto">
            Browse the vault or speak with a specialist. Either way, the next chapter starts in the
            driver's seat.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild variant="ember" size="xl">
              <Link to="/fleet">
                Browse Fleet <ArrowUpRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="emberGhost" size="xl">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

const testimonials = [
  {
    quote:
      "VeloVault didn't sell me a car. They handed me the keys to a memory I'll never forget.",
    name: "Adrian M.",
    car: "Lamborghini Huracán EVO",
    rating: 5,
  },
  {
    quote:
      "From the first call to delivery, the entire process was effortless. Every detail was anticipated.",
    name: "Priya S.",
    car: "Bentley Continental GT",
    rating: 5,
  },
  {
    quote:
      "I've bought cars from a dozen dealers. None of them came close to the VeloVault experience.",
    name: "Joaquín R.",
    car: "Porsche 911 Turbo S",
    rating: 5,
  },
];

function Testimonials() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-14">
          <p className="text-ember uppercase tracking-widest text-xs mb-3">Word of Mouth</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">What Our Clients Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="p-8 rounded-2xl bg-carbon border border-chrome hover:border-ember/40 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <span key={k} className="text-gold">
                    ★
                  </span>
                ))}
              </div>
              <blockquote className="text-lg leading-relaxed text-bone/90 font-display italic">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-chrome">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.car}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
