export type CarType = "Sports" | "Luxury" | "SUV" | "Electric";

export interface Car {
  slug: string;
  name: string;
  brand: string;
  brandSlug: string;
  type: CarType;
  price: string;
  priceValue: number;
  image: string;
  gallery: string[];
  specs: {
    engine: string;
    horsepower: string;
    torque: string;
    zeroSixty: string;
    topSpeed: string;
    drivetrain: string;
  };
  description: string;
  features: string[];
  safety: string[];
  warranty: string;
  finance: string;
}

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const cars: Car[] = [
  {
    slug: "lamborghini-huracan-evo",
    name: "Lamborghini Huracán EVO",
    brand: "Lamborghini",
    brandSlug: "lamborghini",
    type: "Sports",
    price: "$268,000",
    priceValue: 268000,
    image: "https://images.pexels.com/photos/14692592/pexels-photo-14692592.jpeg?auto=compress&cs=tinysrgb&w=1600",
    gallery: [
      "https://images.pexels.com/photos/7707029/pexels-photo-7707029.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/17632057/pexels-photo-17632057.jpeg?auto=compress&cs=tinysrgb&w=1600",
      u("photo-1492144534655-ae79c964c9d7"),
      u("photo-1503376780353-7e6692767b70"),
    ],
    specs: {
      engine: "5.2L V10",
      horsepower: "631 HP",
      torque: "443 lb-ft",
      zeroSixty: "2.9s",
      topSpeed: "202 mph",
      drivetrain: "AWD",
    },
    description:
      "The Huracán EVO is the evolution of the most successful V10-powered Lamborghini ever. A perfect harmony of aerodynamic precision, raw power, and obsessive Italian craftsmanship.",
    features: [
      "Carbon-ceramic brakes",
      "Magneto-rheological suspension",
      "Lamborghini Dinamica Veicolo Integrata",
      "Alcantara & leather interior",
    ],
    safety: ["8 airbags", "Front & rear parking sensors", "Lane departure warning", "ABS with EBD"],
    warranty: "3-year unlimited mileage manufacturer warranty + extendable coverage.",
    finance: "Tailored financing from 4.9% APR. Lease & balloon options available.",
  },
  {
    slug: "ferrari-sf90-stradale",
    name: "Ferrari SF90 Stradale",
    brand: "Ferrari",
    brandSlug: "ferrari",
    type: "Sports",
    price: "$625,000",
    priceValue: 625000,
    image: u("photo-1583121274602-3e2820c69888"),
    gallery: [
      u("photo-1583121274602-3e2820c69888"),
      u("photo-1492144534655-ae79c964c9d7"),
      u("photo-1544636331-e26879cd4d9b"),
    ],
    specs: {
      engine: "4.0L Twin-Turbo V8 Hybrid",
      horsepower: "986 HP",
      torque: "590 lb-ft",
      zeroSixty: "2.5s",
      topSpeed: "211 mph",
      drivetrain: "AWD",
    },
    description:
      "Ferrari's first series-production PHEV. The SF90 Stradale fuses combustion fury with electric immediacy — a thousand horsepower of Maranello engineering.",
    features: ["3 electric motors", "8-speed DCT", "Active aerodynamics", "Manettino dial"],
    safety: ["F1-derived stability control", "Carbon-ceramic brakes", "Adaptive headlights"],
    warranty: "7-year maintenance program included.",
    finance: "Bespoke finance packages available through Ferrari Financial Services.",
  },
  {
    slug: "porsche-911-turbo-s",
    name: "Porsche 911 Turbo S",
    brand: "Porsche",
    brandSlug: "porsche",
    type: "Sports",
    price: "$232,000",
    priceValue: 232000,
    image: u("photo-1552519507-da3b142c6e3d"),
    gallery: [u("photo-1552519507-da3b142c6e3d"), u("photo-1544636331-e26879cd4d9b")],
    specs: {
      engine: "3.7L Twin-Turbo Flat-6",
      horsepower: "640 HP",
      torque: "590 lb-ft",
      zeroSixty: "2.6s",
      topSpeed: "205 mph",
      drivetrain: "AWD",
    },
    description:
      "The benchmark. Generations of refinement compressed into the most usable supercar money can buy.",
    features: ["PDK 8-speed", "Rear-axle steering", "Sport Chrono Package", "Burmester audio"],
    safety: ["Adaptive cruise", "Night vision assist", "Lane keep assist"],
    warranty: "4-year / 50,000 mile warranty.",
    finance: "Porsche Financial Services — flexible terms.",
  },
  {
    slug: "bentley-continental-gt",
    name: "Bentley Continental GT",
    brand: "Bentley",
    brandSlug: "bentley",
    type: "Luxury",
    price: "$245,000",
    priceValue: 245000,
    image: u("photo-1549399542-7e3f8b79c341"),
    gallery: [u("photo-1549399542-7e3f8b79c341"), u("photo-1503376780353-7e6692767b70")],
    specs: {
      engine: "6.0L Twin-Turbo W12",
      horsepower: "626 HP",
      torque: "664 lb-ft",
      zeroSixty: "3.5s",
      topSpeed: "208 mph",
      drivetrain: "AWD",
    },
    description:
      "Crafted in Crewe by hand. The Continental GT defines grand touring - effortless power wrapped in obsessive luxury.",
    features: ["Rotating display", "Diamond-quilted leather", "Naim audio", "Massage seats"],
    safety: ["Night vision", "Active safety assist", "360° camera"],
    warranty: "3-year unlimited mileage.",
    finance: "Bentley Financial Services bespoke programs.",
  },
  {
    slug: "mclaren-720s",
    name: "McLaren 720S",
    brand: "McLaren",
    brandSlug: "mclaren",
    type: "Sports",
    price: "$310,000",
    priceValue: 310000,
    image: "https://images.pexels.com/photos/17883964/pexels-photo-17883964.jpeg?auto=compress&cs=tinysrgb&w=1600",
    gallery: [
      "https://images.pexels.com/photos/17883964/pexels-photo-17883964.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/12568066/pexels-photo-12568066.jpeg?auto=compress&cs=tinysrgb&w=1600",
      u("photo-1492144534655-ae79c964c9d7"),
    ],
    specs: {
      engine: "4.0L Twin-Turbo V8",
      horsepower: "710 HP",
      torque: "568 lb-ft",
      zeroSixty: "2.8s",
      topSpeed: "212 mph",
      drivetrain: "RWD",
    },
    description:
      "Carbon fiber MonoCage II chassis. Race-bred. Road-tamed. McLaren engineering at its sharpest.",
    features: ["Dihedral doors", "Proactive Chassis Control II", "Variable Drift Control"],
    safety: ["Carbon-ceramic brakes", "Active aero rear wing"],
    warranty: "3-year vehicle / 10-year body warranty.",
    finance: "McLaren Financial — preferred rates.",
  },
  {
    slug: "mercedes-amg-gt-63",
    name: "Mercedes-AMG GT 63 S",
    brand: "Mercedes AMG",
    brandSlug: "mercedes-amg",
    type: "Luxury",
    price: "$165,000",
    priceValue: 165000,
    image: u("photo-1603584173870-7f23fdae1b7a"),
    gallery: [u("photo-1603584173870-7f23fdae1b7a"), u("photo-1544636331-e26879cd4d9b")],
    specs: {
      engine: "4.0L Twin-Turbo V8",
      horsepower: "630 HP",
      torque: "664 lb-ft",
      zeroSixty: "3.1s",
      topSpeed: "196 mph",
      drivetrain: "AWD",
    },
    description:
      "Four doors. Zero compromises. Hand-built in Affalterbach with the soul of a race car.",
    features: ["AMG Performance 4MATIC+", "Active rear-wheel steering", "Burmester 3D audio"],
    safety: ["Active distance assist", "Pre-safe", "Blind spot assist"],
    warranty: "4-year unlimited mileage.",
    finance: "Mercedes-Benz Financial Services.",
  },
];

export const carTypes: ("All" | CarType)[] = ["All", "Sports", "Luxury", "SUV", "Electric"];

export const getCar = (slug: string) => cars.find((c) => c.slug === slug);
export const getRelatedCars = (slug: string) =>
  cars.filter((c) => c.slug !== slug).slice(0, 3);
export const getCarsByBrand = (brandSlug: string) =>
  cars.filter((c) => c.brandSlug === brandSlug);
