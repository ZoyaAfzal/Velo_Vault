import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { CarCard } from "@/components/CarCard";
import { getBrand } from "@/lib/data/brands";
import { getCarsByBrand } from "@/lib/data/cars";

export const Route = createFileRoute("/brands/$brand")({
  loader: ({ params }) => {
    const brand = getBrand(params.brand);
    if (!brand) throw notFound();
    return { brand, cars: getCarsByBrand(params.brand) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.brand.name} — VeloVault` },
          { name: "description", content: loaderData.brand.tagline },
          { property: "og:title", content: `${loaderData.brand.name} — VeloVault` },
          { property: "og:description", content: loaderData.brand.history },
          { property: "og:image", content: loaderData.brand.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="pt-40 pb-20 text-center">
      <h1 className="font-display text-4xl">Brand not found</h1>
      <Link to="/brands" className="text-ember mt-4 inline-block">
        ← Back to Brands
      </Link>
    </div>
  ),
  component: BrandDetail,
});

function BrandDetail() {
  const { brand, cars } = Route.useLoaderData();
  const router = useRouter();

  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={brand.image} alt={brand.name} className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <button
            onClick={() => router.history.back()}
            className="group inline-flex items-center gap-2 text-muted-foreground hover:text-ember transition-colors mb-6"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> Back
          </button>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display text-5xl md:text-7xl font-extrabold"
          >
            {brand.name}
          </motion.h1>
          <p className="mt-3 font-display italic text-ember text-xl">{brand.tagline}</p>
          <p className="mt-6 text-muted-foreground max-w-2xl leading-relaxed">{brand.history}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-bold mb-8">
            {brand.name} in the vault ({cars.length})
          </h2>
          {cars.length === 0 ? (
            <p className="text-muted-foreground">No {brand.name} vehicles currently in stock.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cars.map((c: any, i: number) => (
                <CarCard key={c.slug} car={c} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
