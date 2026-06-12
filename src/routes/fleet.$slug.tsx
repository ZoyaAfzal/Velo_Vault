import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CarCard } from "@/components/CarCard";
import { getCar, getRelatedCars } from "@/lib/data/cars";

export const Route = createFileRoute("/fleet/$slug")({
  loader: ({ params }) => {
    const car = getCar(params.slug);
    if (!car) throw notFound();
    return { car, related: getRelatedCars(car.slug) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.car.name} — VeloVault` },
          { name: "description", content: loaderData.car.description },
          { property: "og:title", content: `${loaderData.car.name} — VeloVault` },
          { property: "og:description", content: loaderData.car.description },
          { property: "og:image", content: loaderData.car.image },
          { name: "twitter:image", content: loaderData.car.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="pt-40 pb-20 text-center">
      <h1 className="font-display text-4xl">Vehicle not found</h1>
      <Link to="/fleet" className="text-ember mt-4 inline-block">
        ← Back to Fleet
      </Link>
    </div>
  ),
  component: CarDetail,
});

function CarDetail() {
  const { car, related } = Route.useLoaderData();
  const router = useRouter();
  const [active, setActive] = useState(0);

  return (
    <>
      <div className="pt-28 pb-6 mx-auto max-w-7xl px-6">
        <button
          onClick={() => router.history.back()}
          className="group inline-flex items-center gap-2 text-muted-foreground hover:text-ember transition-colors"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          Back to Fleet
        </button>
      </div>

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-10">
          <div>
            <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-chrome bg-carbon">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={car.gallery[active]}
                  alt={car.name}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="grid grid-cols-4 gap-3 mt-4">
              {car.gallery.map((g: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                    active === i ? "border-ember" : "border-chrome hover:border-bone/30"
                  }`}
                >
                  <img src={g} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-ember uppercase tracking-widest text-xs">{car.brand}</p>
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mt-2 text-balance">
              {car.name}
            </h1>
            <p className="mt-3 font-display text-3xl text-gold">{car.price}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                car.specs.engine,
                car.specs.horsepower,
                car.specs.torque,
                car.specs.zeroSixty,
                car.specs.topSpeed,
                car.specs.drivetrain,
              ].map((s) => (
                <span
                  key={s}
                  className="text-xs px-3 py-1.5 rounded-full bg-chrome text-bone/80 uppercase tracking-wider"
                >
                  {s}
                </span>
              ))}
            </div>

            <p className="mt-6 text-muted-foreground leading-relaxed">{car.description}</p>

            <Accordion type="single" collapsible className="mt-8">
              <AccordionItem value="features" className="border-chrome">
                <AccordionTrigger className="text-bone">Features</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-1.5 text-muted-foreground">
                    {car.features.map((f: string) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="safety" className="border-chrome">
                <AccordionTrigger className="text-bone">Safety</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-1.5 text-muted-foreground">
                    {car.safety.map((f: string) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="warranty" className="border-chrome">
                <AccordionTrigger className="text-bone">Warranty</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {car.warranty}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="finance" className="border-chrome">
                <AccordionTrigger className="text-bone">Finance Options</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {car.finance}
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="ember" size="lg">
                <Link to="/contact">
                  Book a Test Drive <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="emberGhost" size="lg">
                <Link to="/contact">Contact About This Car</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-carbon/50 border-t border-chrome">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-bold mb-8">You might also like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((c: any, i: number) => (
              <CarCard key={c.slug} car={c} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
