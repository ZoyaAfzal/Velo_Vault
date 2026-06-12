import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { BrandCard } from "@/components/BrandCard";
import { brands } from "@/lib/data/brands";
import { cars } from "@/lib/data/cars";

export const Route = createFileRoute("/brands/")({
  head: () => ({
    meta: [
      { title: "Brands — VeloVault" },
      {
        name: "description",
        content: "Explore VeloVault's premium brand partners - from Lamborghini to McLaren.",
      },
      { property: "og:title", content: "Brands - VeloVault" },
      { property: "og:description", content: "Premium marques curated by VeloVault." },
    ],
  }),
  component: BrandsPage,
});

function BrandsPage() {
  return (
    <>
      <PageHero
        title="Our Premium Brands"
        subtitle="A roster of the world's most respected marques - every one of them in our showroom."
        image="https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1920&q=80&auto=format&fit=crop"
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {brands.map((b) => (
            <BrandCard
              key={b.slug}
              brand={b}
              modelCount={cars.filter((c) => c.brandSlug === b.slug).length}
            />
          ))}
        </div>
      </section>
    </>
  );
}
