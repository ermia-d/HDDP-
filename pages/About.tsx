import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { AboutUs } from "@/components/landing/AboutUs";

const facts = [
  {
    value: "2026",
    label: "Project started",
    desc: "Creative Innovation programme, Spring 2026",
  },
  {
    value: "HvA",
    label: "Home institution",
    desc: "Amsterdam University of Applied Sciences",
  },
  {
    value: "FDMCI",
    label: "Faculty",
    desc: "Digital Media & Creative Industries",
  },
  {
    value: "Open",
    label: "License",
    desc: "All datasets, kits, and code published openly",
  },
];

const pillars = [
  {
    title: "Health data, made accessible",
    desc: "Physiological signals — heart rate, breathing, movement, sleep — carry meaning that designers can act on. HDDP curates, cleans, and documents these datasets so that the first hour with health data is spent on ideas, not wrangling.",
  },
  {
    title: "Hardware without the hardware barrier",
    desc: "Modular sensor kits built on Arduino and Raspberry Pi let students connect real biosensors to their design tools in minutes. No prior electronics knowledge required — the kits are designed to disappear into the design process.",
  },
  {
    title: "A community of practice",
    desc: "HDDP is not just a resource library. It is a growing network of design practitioners, researchers, and students working at the intersection of health, data, and everyday experience. Case studies, tutorials, and shared code are contributed by this community.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1">

        {/* ── Page hero ─────────────────────────────────────────────────────── */}
        <section className="py-20 px-6 lg:px-8 border-b border-border">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-widest text-foreground/40 mb-4">
                About
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight text-foreground">
                A platform built for designers who want to work with real health signals.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="text-base text-foreground/55 leading-relaxed md:pb-1"
            >
              The Health-Data-Design Playground was initiated by the Digital Life Research
              Group at HvA to close the gap between what design students envision and what
              they can realistically prototype — using biosensors, open datasets, and
              design-friendly code templates.
            </motion.p>
          </div>
        </section>

        {/* ── Fast facts ────────────────────────────────────────────────────── */}
        <section className="py-16 px-6 lg:px-8 border-b border-border">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden">
              {facts.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
                  className="bg-background p-7 hover:bg-secondary/40 transition-colors duration-200"
                >
                  <div className="text-2xl font-bold text-foreground font-mono mb-1">{f.value}</div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-foreground/35 mb-2">{f.label}</div>
                  <div className="text-xs text-foreground/50 leading-snug">{f.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Mission (AboutUs) ─────────────────────────────────────────────── */}
        <AboutUs />

        {/* ── What HDDP is ──────────────────────────────────────────────────── */}
        <section className="py-24 px-6 lg:px-8 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl font-bold tracking-tight text-foreground mb-12"
            >
              What HDDP is
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                  className="bg-background p-8 flex flex-col gap-4 hover:bg-secondary/40 transition-colors duration-200"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/30">
                    0{i + 1}
                  </span>
                  <h3 className="text-base font-bold text-foreground leading-snug">{p.title}</h3>
                  <p className="text-sm text-foreground/55 leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Team CTA ──────────────────────────────────────────────────────── */}
        <section className="py-16 px-6 lg:px-8 border-t border-border bg-secondary/30">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <h2 className="text-xl font-bold text-foreground mb-1">Meet the people behind HDDP</h2>
              <p className="text-sm text-foreground/50">
                Researchers, designers, and engineers at HvA's Digital Life Research Group.
              </p>
            </div>
            <Link
              href="/team"
              className="inline-flex items-center justify-center shrink-0 text-sm font-semibold px-6 py-3 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
            >
              View the team →
            </Link>
          </motion.div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
