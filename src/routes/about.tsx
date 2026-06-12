import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, Shield, Tag, Heart, MapPin, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StatsBar } from "@/components/StatsBar";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — VeloVault" },
      {
        name: "description",
        content:
          "VeloVault is a curator of extraordinary machines. Meet the founder, mission, and the passion behind the vault.",
      },
      { property: "og:title", content: "About — VeloVault" },
      {
        property: "og:description",
        content: "The story, mission, and people behind VeloVault.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        title="About VeloVault"
        subtitle="A curator of extraordinary machines, built for people who measure life in horsepower and heartbeats."
        image="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80&auto=format&fit=crop"
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-ember uppercase tracking-widest text-xs mb-3">Our Journey</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-balance">
              A decade chasing the extraordinary.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded in 2014, VeloVault began with a single garage and a singular obsession —
              connecting rare machines with the people who deserve them. Today we operate across
              the globe with a curated inventory of over five hundred vehicles.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our mission is unchanged. Find the finest, vet it ruthlessly, and place it in the
              right hands.
            </p>
          </motion.div>
          <motion.img
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80&auto=format&fit=crop"
            alt="Fleet showroom"
            className="rounded-2xl border border-chrome aspect-[4/3] object-cover"
          />
        </div>
      </section>

      <StatsBar />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900&q=80&auto=format&fit=crop"
            alt="Founder"
            className="rounded-2xl border border-chrome aspect-[4/5] object-cover"
          />
          <div>
            <p className="text-ember uppercase tracking-widest text-xs mb-3">Meet the Founder</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Marcus Vidal</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Marcus spent fifteen years sourcing vehicles for collectors across three continents
              before founding VeloVault. His philosophy is simple — every car has a story, every
              buyer deserves the truth, and the deal is only done when the keys are in the right
              hand.
            </p>
            <h3 className="font-display text-2xl font-bold mt-8 mb-3">Leadership &amp; Expertise</h3>
            <p className="text-muted-foreground leading-relaxed">
              Backed by a team of master technicians, certified appraisers, and concierge
              specialists — every member of VeloVault is selected for one trait: obsession with the
              craft.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-carbon/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <p className="text-ember uppercase tracking-widest text-xs mb-3">Our Values</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">What we stand for.</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { Icon: Sparkles, title: "Excellence" },
              { Icon: Shield, title: "Reliability" },
              { Icon: Tag, title: "Affordability" },
              { Icon: Heart, title: "Loyalty" },
            ].map(({ Icon, title }) => (
              <motion.div
                key={title}
                whileHover={{ y: -6 }}
                className="group p-6 rounded-2xl bg-carbon border border-chrome hover:border-ember transition-all text-center"
              >
                <div className="mx-auto grid place-items-center h-14 w-14 rounded-full bg-ember/10 text-ember mb-4">
                  <Icon className="size-6" />
                </div>
                <h3 className="font-display text-xl font-bold">{title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
