export interface Brand {
  slug: string;
  name: string;
  tagline: string;
  history: string;
  image: string;
}

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const brands: Brand[] = [
  {
    slug: "lamborghini",
    name: "Lamborghini",
    tagline: "Italian fury, sculpted in carbon.",
    history:
      "Born in Sant'Agata Bolognese in 1963, Lamborghini was forged by Ferruccio Lamborghini's defiance of convention. Today it remains the loudest, sharpest voice in Italian performance.",
    image: "https://images.pexels.com/photos/31098276/pexels-photo-31098276.jpeg?w=1600&q=80",
  },
  {
    slug: "ferrari",
    name: "Ferrari",
    tagline: "The prancing horse, since 1947.",
    history:
      "From Enzo's first 125 S to today's hybrid hypercars, Ferrari is the gold standard of motorsport-derived road cars. Maranello craftsmanship in every weld.",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1600&q=80",
  },
  {
    slug: "porsche",
    name: "Porsche",
    tagline: "Engineered in Zuffenhausen.",
    history:
      "Six decades of evolution from the 356 to the 911 Turbo S. Porsche turns engineering precision into a religion.",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1600&q=80",
  },
  {
    slug: "bentley",
    name: "Bentley",
    tagline: "Crafted by hand in Crewe.",
    history:
      "Walter Owen Bentley set out to build 'a good car, a fast car, the best in its class.' A century later, that mandate still holds.",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1600&q=80",
  },
  {
    slug: "mclaren",
    name: "McLaren",
    tagline: "Race-bred. Road-refined.",
    history:
      "From Bruce McLaren's first F1 win to the modern hypercar era, McLaren's mission is singular — speed without compromise.",
    image: "https://images.pexels.com/photos/17883964/pexels-photo-17883964.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    slug: "mercedes-amg",
    name: "Mercedes AMG",
    tagline: "One man, one engine.",
    history:
      "Hand-built in Affalterbach, every AMG engine is signed by the technician who built it. Performance as personal commitment.",
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1600&q=80",
  },
];

export const marqueeBrands = [
  "Lamborghini",
  "Ferrari",
  "Porsche",
  "Bentley",
  "Rolls-Royce",
  "McLaren",
  "Aston Martin",
  "Bugatti",
  "Maserati",
  "Mercedes AMG",
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
