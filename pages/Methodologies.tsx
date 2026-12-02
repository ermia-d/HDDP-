import { motion } from "framer-motion";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { FourPillars } from "@/components/landing/FourPillars";
import { Workflow } from "@/components/landing/Workflow";

const principles = [
  {
    num: "01",
    title: "Design-led, not engineering-led",
    desc: "Every tool, dataset, and sensor kit is evaluated first by whether a designer with no electronics background can pick it up and make something meaningful within a day.",
  },
  {
    num: "02",
    title: "Open by default",
    desc: "All datasets, code templates, and documentation are published under open licenses. Nothing behind a login, nothing behind a paywall — for students or for the research community.",
  },
  {
    num: "03",
    title: "Iterative and co-designed",
    desc: "Each platform phase includes structured feedback sessions with the practitioners and students who will actually use the outputs. We build, test, revise — no big-bang releases.",
  },
  {
    num: "04",
    title: "Real signals, real bodies",
    desc: "We prioritise physiological data collected from consenting participants over synthetic benchmarks. Design interventions built on real data behave differently — and better — in the wild.",
  },
];

export default function Methodologies() {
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
                Methodologies
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight text-foreground">
                How we research, build, and teach.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="text-base text-foreground/55 leading-relaxed md:pb-1"
            >
              HDDP is structured around two complementary frameworks: a four-phase project
              roadmap that governs how the platform itself is built and released, and a
              four-step design workflow that guides students and practitioners as they work
              with health data. Both are open, iterative, and grounded in real use.
            </motion.p>
          </div>
        </section>

        {/* ── Four phases ───────────────────────────────────────────────────── */}
        <FourPillars />

        {/* ── How it works ──────────────────────────────────────────────────── */}
        <Workflow />

        {/* ── Design principles ─────────────────────────────────────────────── */}
        <section className="py-24 px-6 lg:px-8 border-t border-border">
          <div className="max-w-6xl mx-auto">

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-12"
            >
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Guiding principles
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden">
              {principles.map((p, i) => (
                <motion.div
                  key={p.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
                  className="bg-background p-8 hover:bg-secondary/40 transition-colors duration-200"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/30 mb-4 block">
                    {p.num}
                  </span>
                  <h3 className="text-base font-bold text-foreground mb-3 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-sm text-foreground/55 leading-relaxed">
                    {p.desc}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
