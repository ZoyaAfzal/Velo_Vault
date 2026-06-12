import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/fleet", label: "Our Fleet" },
  { to: "/brands", label: "Car Brands" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 1]);

  return (
    <motion.nav className="fixed top-0 z-50 w-full backdrop-blur-xl bg-obsidian/80">
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute inset-x-0 bottom-0 h-px bg-chrome"
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 group">
          <motion.span
            whileHover={{ rotate: 15, scale: 1.1 }}
            className="grid place-items-center h-9 w-9 rounded-full bg-ember/10 text-ember"
          >
            <Zap className="size-5" fill="currentColor" />
          </motion.span>
          <span className="font-display text-xl font-bold tracking-tight">
            Velo<span className="text-ember">Vault</span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="text-bone/80 hover:text-ember transition-colors relative
                  after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0
                  after:bg-ember after:transition-all hover:after:w-full"
                activeProps={{ className: "text-ember after:w-full" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button asChild variant="ember" size="default">
            <Link to="/contact">Book a Test Drive</Link>
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-bone p-2"
          aria-label="Menu"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0 }}
        className="lg:hidden overflow-hidden border-t border-chrome bg-obsidian"
      >
        <ul className="flex flex-col p-6 gap-4">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-bone/80 hover:text-ember text-lg"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Button asChild variant="ember" size="default" className="w-full">
              <Link to="/contact" onClick={() => setOpen(false)}>
                Book a Test Drive
              </Link>
            </Button>
          </li>
        </ul>
      </motion.div>
    </motion.nav>
  );
}
