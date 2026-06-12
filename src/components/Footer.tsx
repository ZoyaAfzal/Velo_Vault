import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, MessageCircle, Zap, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className="bg-obsidian border-t border-chrome"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <span className="grid place-items-center h-9 w-9 rounded-full bg-ember/10 text-ember">
              <Zap className="size-5" fill="currentColor" />
            </span>
            <span className="font-display text-xl font-bold">
              Velo<span className="text-ember">Vault</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
            Drive the extraordinary. A curated vault of the world's finest performance and luxury
            machines.
          </p>
          <div className="flex gap-3">
            {[Twitter, Instagram, Facebook, MessageCircle].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid place-items-center h-10 w-10 rounded-full border border-chrome text-bone/70 hover:border-ember hover:text-ember transition-colors"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm uppercase tracking-widest text-bone mb-5">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-ember">Home</Link></li>
            <li><Link to="/about" className="hover:text-ember">About</Link></li>
            <li><Link to="/fleet" className="hover:text-ember">Our Fleet</Link></li>
            <li><Link to="/contact" className="hover:text-ember">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm uppercase tracking-widest text-bone mb-5">
            Explore
          </h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link to="/brands" className="hover:text-ember">Brands</Link></li>
            <li><Link to="/blog" className="hover:text-ember">Blog</Link></li>
            <li><Link to="/fleet" className="hover:text-ember">New Arrivals</Link></li>
            <li><Link to="/contact" className="hover:text-ember">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm uppercase tracking-widest text-bone mb-5">
            Newsletter
          </h4>
          <p className="text-sm text-muted-foreground mb-4">
            New arrivals and stories from the driver's seat.
          </p>
          <form className="flex gap-2">
            <Input
              type="email"
              placeholder="you@example.com"
              className="bg-carbon border-chrome text-bone placeholder:text-muted-foreground"
            />
            <Button variant="ember" size="icon" type="submit">
              <Mail className="size-4" />
            </Button>
          </form>
        </div>
      </div>

      <div className="border-t border-chrome">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} VeloVault. All rights reserved.</p>
          <p>
            Powered by{" "}
            <a
              href="https://axistechgroup.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ember transition-colors"
            >
              AxisTechGroup
            </a>
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
