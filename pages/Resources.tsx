import { motion } from "framer-motion";
import { BookOpen, PlayCircle, Archive, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import cardHardware from "@/assets/card-hardware-nobg.png";
import cardAi from "@/assets/card-ux-nobg.png";
import cardDatasets from "@/assets/card-datasets-nobg.png";
import cardSoftware from "@/assets/card-software-nobg.png";


const categoryCards = [
  {
    id: "sensor-kits",
    image: cardHardware,
    title: "Sensor Kits",
    desc: "Datasheets, setup guides, and wiring diagrams for every HDDP biosensor kit — heart rate, EEG, sleep tracking, and more.",
    cta: "Browse Sensor Kits →",
    category: "Hardware",
    href: "/kits",
  },
  {
    id: "datasets",
    image: cardDatasets,
    title: "Datasets",
    desc: "Curated, labelled health datasets — PhysioNet, MIMIC, sleep studies, HRV timeseries — ready for design exploration.",
    cta: "Browse Datasets →",
    category: "Data",
    href: "/datasets",
  },
  {
    id: "software",
    image: cardSoftware,
    title: "Software Stack",
    desc: "Arduino sketches, Processing sketches, TouchDesigner patches, and Python notebooks — all open-source and beginner-friendly.",
    cta: "View Software Docs →",
    category: "Code",
    href: "#",
  },
  {
    id: "methods",
    image: cardAi,
    title: "Design Methods",
    desc: "Research methodologies, design frameworks, and annotation guides for working with health data in creative projects.",
    cta: "Explore Methods →",
    category: "Methodology",
    href: "#",
  },
];

const discoverCards = [
  {
    icon: BookOpen,
    title: "Learn HDDP",
    desc: "Guided learning paths from your first sensor read to a finished design prototype.",
    href: "#",
  },
  {
    icon: PlayCircle,
    title: "Tutorials",
    desc: "Hands-on project walkthroughs with full source code, wiring diagrams, and design notes.",
    href: "#",
  },
  {
    icon: Archive,
    title: "Student Projects",
    desc: "Reference designs and finished prototypes from HDDP students and the HvA research team.",
    href: "#",
  },
];

const updates = [
  { tag: "Sensor Kit", title: "HDDP Biosensor Kit v1 — Setup Guide & Pinouts",           date: "Apr 28, 2026" },
  { tag: "Dataset",    title: "PhysioNet HRV Collection — Annotation Notes",             date: "Apr 21, 2026" },
  { tag: "Tutorial",   title: "Visualising Sleep Data with TouchDesigner",               date: "Apr 14, 2026" },
  { tag: "Software",   title: "Arduino + Processing Starter Templates v2.0 Released",   date: "Apr 7,  2026" },
];

export default function Resources() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          {/* Page header */}
          <div className="mb-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-2">
                Resources
              </h1>
              <p className="text-sm text-foreground/55">
                Everything you need to start designing with health data — sensor kits, datasets, software, and learning materials.
              </p>
            </motion.div>
          </div>

          {/* 2×2 category cards */}
          <div className="mb-10">
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
              {categoryCards.map((card, i) => (
                <motion.a
                  key={card.id}
                  href={card.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 22 } }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-secondary/60 hover:bg-secondary/80 transition-colors duration-200"
                >
                  {/* Image area */}
                  <div className="relative h-40 flex items-end justify-center px-6 pt-6 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="relative z-10 h-full w-auto max-w-full object-contain object-bottom drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  {/* Text area */}
                  <div className="p-5 flex flex-col gap-1.5 border-t border-border/60">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">
                      {card.category}
                    </p>
                    <h2 className="text-sm font-bold text-foreground">{card.title}</h2>
                    <p className="text-xs text-foreground/50 leading-relaxed">
                      {card.desc}
                    </p>
                    <span className="mt-2 text-xs font-semibold text-foreground/55 group-hover:text-foreground transition-colors">
                      {card.cta}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Discover + Latest Updates */}
          <div>

            {/* Discover */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.32 }}
              className="mb-8"
            >
              <h2 className="text-base font-bold text-foreground mb-4">Discover</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {discoverCards.map((card, i) => (
                  <motion.a
                    key={i}
                    href={card.href}
                    whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 22 } }}
                    className="group flex flex-col gap-4 p-5 rounded-xl border border-border bg-secondary/60 hover:bg-secondary/80 transition-colors duration-200"
                  >
                    <card.icon className="w-5 h-5 text-foreground/40 group-hover:text-foreground transition-colors" />
                    <div>
                      <h3 className="text-sm font-bold text-foreground mb-1 flex items-center gap-1">
                        {card.title}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-60 transition-opacity" />
                      </h3>
                      <p className="text-xs text-foreground/50 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Latest updates */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.44 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-foreground">Latest Updates</h2>
                <a href="#" className="text-xs font-medium text-foreground/45 hover:text-foreground transition-colors flex items-center gap-1">
                  View all <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
              <div className="rounded-xl border border-border overflow-hidden">
                {updates.map((item, i) => (
                  <a
                    key={i}
                    href="#"
                    className="group flex items-center justify-between px-5 py-4 bg-secondary/40 hover:bg-secondary/70 transition-colors border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="shrink-0 text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded bg-background border border-border text-foreground/45">
                        {item.tag}
                      </span>
                      <span className="text-sm font-medium text-foreground/75 truncate group-hover:text-foreground transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <span className="text-xs text-foreground/35 hidden sm:block ml-4 shrink-0">{item.date}</span>
                  </a>
                ))}
              </div>
            </motion.div>

          </div>
        </div>{/* end max-w-6xl */}
      </main>

      <Footer />
    </div>
  );
}
