import { motion } from "framer-motion";
import { Link } from "wouter";

const cols = [
  {
    heading: "Platform",
    links: [
      { label: "Datasets", href: "/datasets" },
      { label: "Sensor Kits", href: "/kits" },
      { label: "Software Resources", href: "/resources" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { label: "Tutorials", href: "/tutorials" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Community", href: "/community" },
    ],
  },
  {
    heading: "Project",
    links: [
      { label: "Methodologies", href: "/methodologies" },
      { label: "About HDDP", href: "/about" },
      { label: "Research Team", href: "/team" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-16 pb-10">

        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="col-span-2 md:col-span-1"
          >
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 bg-background/10 rounded flex items-center justify-center p-1.5">
                <svg width="100%" height="100%" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="0"   y="0"   width="5" height="5" rx="1" fill="white" opacity="0.25"/>
                  <rect x="6.5" y="0"   width="5" height="5" rx="1" fill="white" opacity="0.55"/>
                  <rect x="13"  y="0"   width="5" height="5" rx="1" fill="white" opacity="1"/>
                  <rect x="0"   y="6.5" width="5" height="5" rx="1" fill="white" opacity="0.55"/>
                  <rect x="6.5" y="6.5" width="5" height="5" rx="1" fill="white" opacity="1"/>
                  <rect x="13"  y="6.5" width="5" height="5" rx="1" fill="white" opacity="0.55"/>
                  <rect x="0"   y="13"  width="5" height="5" rx="1" fill="white" opacity="1"/>
                  <rect x="6.5" y="13"  width="5" height="5" rx="1" fill="white" opacity="0.55"/>
                  <rect x="13"  y="13"  width="5" height="5" rx="1" fill="white" opacity="0.25"/>
                </svg>
              </div>
              <span className="font-bold text-base tracking-tight text-background">HDDP</span>
            </div>
            <p className="text-sm text-background/70 leading-relaxed mb-4">
              Health-Data-Design Playground.<br />
              A HvA Creative Innovation project.
            </p>
            <span className="text-xs font-semibold uppercase tracking-widest text-background/50">
              Mar 2026 – Feb 2027
            </span>
          </motion.div>

          {/* Link columns — staggered */}
          {cols.map((col, i) => (
            <motion.div
              key={col.heading}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 + i * 0.07 }}
            >
              <h4 className="text-[10px] font-semibold uppercase tracking-widest text-background/55 mb-4">
                {col.heading}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/75 hover:text-background transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-background/50">
            &copy; {new Date().getFullYear()} Digital Life Research Group · Hogeschool van Amsterdam
          </p>
          <div className="flex items-center gap-5">
            <Link href="/resources" className="text-xs text-background/50 hover:text-background/80 transition-colors">Get Started</Link>
            <a
              href="https://www.hva.nl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-background/50 hover:text-background/80 transition-colors"
            >
              HvA.nl ↗
            </a>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}
