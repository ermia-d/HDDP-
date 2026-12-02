import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Resources",      href: "/resources" },
    { name: "Projects",       href: "/case-studies" },
    { name: "Methodologies",  href: "/methodologies" },
    { name: "About",          href: "/about" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm border-b border-border"
          : "bg-background border-b border-border/60"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <motion.div
              className="w-7 h-7 bg-foreground rounded-md flex items-center justify-center p-1"
              whileHover={{ rotate: 5, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <svg width="100%" height="100%" viewBox="0 0 18 18" fill="none">
                <rect x="0"    y="0"    width="5" height="5" rx="1" fill="white" opacity="0.3"/>
                <rect x="6.5"  y="0"    width="5" height="5" rx="1" fill="white" opacity="0.6"/>
                <rect x="13"   y="0"    width="5" height="5" rx="1" fill="white" opacity="1"/>
                <rect x="0"    y="6.5"  width="5" height="5" rx="1" fill="white" opacity="0.6"/>
                <rect x="6.5"  y="6.5"  width="5" height="5" rx="1" fill="white" opacity="1"/>
                <rect x="13"   y="6.5"  width="5" height="5" rx="1" fill="white" opacity="0.6"/>
                <rect x="0"    y="13"   width="5" height="5" rx="1" fill="white" opacity="1"/>
                <rect x="6.5"  y="13"   width="5" height="5" rx="1" fill="white" opacity="0.6"/>
                <rect x="13"   y="13"   width="5" height="5" rx="1" fill="white" opacity="0.3"/>
              </svg>
            </motion.div>
            <span className="font-bold text-sm tracking-widest uppercase text-foreground">HDDP</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-sm text-foreground/60 hover:text-foreground transition-colors duration-150 font-medium py-1"
                onMouseEnter={() => setHoveredLink(link.name)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {link.name}
                {hoveredLink === link.name && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground/50 rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
          >
            <AnimatePresence mode="wait">
              {mobileMenuOpen
                ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.12 }}><X className="w-5 h-5" /></motion.div>
                : <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.12 }}><Menu className="w-5 h-5" /></motion.div>
              }
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-border overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15, delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    className="block px-2 py-2.5 text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
