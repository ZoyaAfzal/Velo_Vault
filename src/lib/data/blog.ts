export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  image: string;
  content: string;
}

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const blog: BlogPost[] = [
  {
    slug: "future-of-electric-supercars",
    title: "The Future of Electric Supercars",
    excerpt:
      "Battery tech is rewriting the rulebook. We break down what the next decade of electrified performance looks like.",
    category: "Industry",
    author: "Mara Khalifa",
    date: "March 12, 2026",
    image: u("photo-1511919884226-fd3cad34687c"),
    content:
      "Electric supercars are no longer a novelty. With sub-two-second 0-60s and 800V architectures, manufacturers are rethinking what 'performance' means. In this piece we unpack the engineering shifts driving the segment, from solid-state batteries to torque-vectoring AWD and what they mean for collectors.\n\nThe weight problem isn't solved. But active aero, regenerative damping, and carbon-tub chassis are closing the gap fast.",
  },
  {
    slug: "buying-your-first-supercar",
    title: "Buying Your First Supercar - A Field Guide",
    excerpt:
      "From PPI inspections to insurance pitfalls, here's everything you need to know before signing the paperwork.",
    category: "Guides",
    author: "Daniel Reyes",
    date: "February 28, 2026",
    image: u("photo-1502877338535-766e1452684a"),
    content:
      "Your first supercar should be an event, not a regret. We've assembled the essentials — pre-purchase inspections, ownership cost modeling, depreciation curves, and the dealer red flags every buyer should know.\n\nNever skip the PPI. Always negotiate the warranty. And remember: tires, brakes, and clutches are the real running costs.",
  },
  {
    slug: "track-day-essentials",
    title: "Track Day Essentials - What to Pack",
    excerpt:
      "Your car is ready. Are you? A complete kit list and prep routine from the VeloVault driving coaches.",
    category: "Driving",
    author: "Eli Tanaka",
    date: "February 4, 2026",
    image: u("photo-1493238792000-8113da705763"),
    content:
      "A productive track day is 60% preparation. Bring tire pressure gauges, brake bleeders, spare pads, and electrolytes. Sleep more than you think you need.\n\nMost importantly, drive within your limits. Heroes finish the session. Egos don't.",
  },
];

export const getPost = (slug: string) => blog.find((p) => p.slug === slug);
export const getRelatedPosts = (slug: string) =>
  blog.filter((p) => p.slug !== slug).slice(0, 2);
