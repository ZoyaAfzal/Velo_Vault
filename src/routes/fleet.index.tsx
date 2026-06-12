import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CarCard } from "@/components/CarCard";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { brands } from "@/lib/data/brands";
import { cars, carTypes } from "@/lib/data/cars";

export const Route = createFileRoute("/fleet/")({
  head: () => ({
    meta: [
      { title: "Our Fleet — VeloVault" },
      {
        name: "description",
        content:
          "Browse VeloVault's curated fleet of supercars, luxury, and performance vehicles. Filter by brand, type, and price.",
      },
      { property: "og:title", content: "Our Fleet — VeloVault" },
      {
        property: "og:description",
        content: "Curated supercars, luxury, and rare performance vehicles.",
      },
    ],
  }),
  component: FleetPage,
});

function FleetPage() {
  const [brand, setBrand] = useState("all");
  const [type, setType] = useState("All");
  const [price, setPrice] = useState("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return cars.filter((c) => {
      if (brand !== "all" && c.brandSlug !== brand) return false;
      if (type !== "All" && c.type !== type) return false;
      if (price === "low" && c.priceValue > 250000) return false;
      if (price === "mid" && (c.priceValue <= 250000 || c.priceValue > 500000)) return false;
      if (price === "high" && c.priceValue <= 500000) return false;
      if (q && !c.name.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [brand, type, price, q]);

  return (
    <>
      <PageHero
        title="Our Fleet"
        subtitle="Every vehicle in the vault - sourced, inspected, and ready for the road."
        image="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80&auto=format&fit=crop"
      />

      <section className="py-12 border-y border-chrome bg-carbon/40">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search models..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="pl-9 bg-carbon border-chrome h-11"
            />
          </div>
          <Select value={brand} onValueChange={setBrand}>
            <SelectTrigger className="bg-carbon border-chrome h-11">
              <SelectValue placeholder="Brand" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Brands</SelectItem>
              {brands.map((b) => (
                <SelectItem key={b.slug} value={b.slug}>
                  {b.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger className="bg-carbon border-chrome h-11">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              {carTypes.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={price} onValueChange={setPrice}>
            <SelectTrigger className="bg-carbon border-chrome h-11">
              <SelectValue placeholder="Price" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Price</SelectItem>
              <SelectItem value="low">Under $250K</SelectItem>
              <SelectItem value="mid">$250K – $500K</SelectItem>
              <SelectItem value="high">$500K+</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-muted-foreground text-sm mb-6">
            Showing <span className="text-bone">{filtered.length}</span> of {cars.length} vehicles
          </p>
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground">
              No vehicles match those filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((c, i) => (
                <CarCard key={c.slug} car={c} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
