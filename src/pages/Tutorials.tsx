import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Play } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

const levels = ["All", "Beginner", "Intermediate", "Advanced"] as const;

const featured = {
  title: "From sensor to screen in 30 minutes",
  description:
    "Connect an HDDP heart-rate sensor, stream live PPG data to your laptop, run a simple visualisation in Processing, and add a breath-rate overlay — all in one sitting. No prior sensor experience needed.",
  duration: "32 min",
  level: "Beginner" as const,
  tags: ["Getting Started", "PPG Sensor", "Processing"],
};

const tutorials = [
  {
    title: "Reading heart rate data with Arduino",
    description: "Connect the HDDP PPG sensor, parse BPM output, and log timestamped readings over Serial to your laptop.",
    duration: "12 min",
    level: "Beginner" as const,
    tags: ["Arduino", "PPG", "Serial"],
  },
  {
    title: "Visualising HRV with p5.js",
    description: "Load an RR-interval dataset from PhysioNet and draw an animated Poincaré plot that updates as new data arrives.",
    duration: "28 min",
    level: "Intermediate" as const,
    tags: ["p5.js", "HRV", "PhysioNet"],
  },
  {
    title: "Multi-sensor fusion — EDA + BPM",
    description: "Combine skin-conductance and heart-rate streams into a combined stress index, visualised as a live dashboard in Python.",
    duration: "35 min",
    level: "Advanced" as const,
    tags: ["EDA", "Python", "Sensor Fusion"],
  },
  {
    title: "Building a real-time biofeedback display",
    description: "Pipe live sensor streams into a TouchDesigner patch, add threshold triggers, and drive generative visuals from your own body data.",
    duration: "18 min",
    level: "Beginner" as const,
    tags: ["TouchDesigner", "Biofeedback", "Real-Time"],
  },
  {
    title: "Annotating a sleep dataset for design",
    description: "Use the HDDP annotation tool to label sleep stages in an actigraphy CSV, then export annotated data ready for design prototypes.",
    duration: "22 min",
    level: "Intermediate" as const,
    tags: ["Sleep Data", "Annotation", "CSV"],
  },
  {
    title: "Designing for breath — paced breathing UI",
    description: "Read breathing rate from the chest strap, smooth the signal with a rolling average, and drive a calm animated breathing guide in the browser.",
    duration: "40 min",
    level: "Advanced" as const,
    tags: ["Breathing", "Web", "Signal Processing"],
  },
];

const levelColor: Record<string, string> = {
  Beginner: "bg-brand-green/10 text-brand-green border-brand-green/20",
  Intermediate: "bg-brand-yellow/20 text-amber-700 border-amber-200",
  Advanced: "bg-brand-coral/10 text-brand-coral border-brand-coral/20",
};

export function Tutorials() {
  const [activeLevel, setActiveLevel] = useState<typeof levels[number]>("All");
  const filtered = activeLevel === "All" ? tutorials : tutorials.filter((t) => t.level === activeLevel);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">


          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mb-14"
          >
            <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">
              Learn by building
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
              Tutorials
            </h1>
            <p className="text-base text-foreground/60 max-w-2xl leading-relaxed">
              Practical, self-contained guides for every stage of the health-data-design workflow — from your first sensor read to a finished interactive installation.
            </p>
          </motion.div>

          {/* Featured */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3, transition: { type: "spring", stiffness: 300, damping: 22 } }}
            transition={{ duration: 0.3, ease: "easeOut", delay: 0.05 }}
            className="mb-12 rounded-xl border border-border bg-secondary/60 p-8 lg:p-10"
          >
            <div className="flex items-start justify-between mb-5 gap-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">
                Featured tutorial
              </p>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${levelColor[featured.level]}`}>
                {featured.level}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3 leading-snug max-w-2xl">
              {featured.title}
            </h2>
            <p className="text-sm text-foreground/60 leading-relaxed mb-7 max-w-2xl">
              {featured.description}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                Start tutorial
              </a>
              <span className="flex items-center gap-1.5 text-xs text-foreground/55">
                <Clock className="w-3 h-3" />
                {featured.duration}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {featured.tags.map((t) => (
                  <span key={t} className="text-[10px] font-medium px-2 py-0.5 rounded bg-background border border-border text-foreground/50">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Filter bar */}
          <div className="flex flex-wrap gap-2 mb-8">
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => setActiveLevel(l)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded border transition-colors ${
                  l === activeLevel
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background text-foreground/55 border-border hover:text-foreground hover:border-foreground/40"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Tutorials grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((tut, i) => (
              <motion.a
                key={tut.title}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 22 } }}
                transition={{ duration: 0.22, ease: "easeOut", delay: i * 0.03 }}
                className="group h-full flex flex-col bg-secondary/60 border border-border rounded-xl p-6 hover:bg-secondary/80 hover:border-border/80 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${levelColor[tut.level]}`}>
                    {tut.level}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {tut.duration}
                  </span>
                </div>

                <div className="flex-1 mb-5">
                  <h3 className="text-base font-bold text-foreground mb-1.5 leading-snug group-hover:text-foreground/80 transition-colors">
                    {tut.title}
                  </h3>
                  <p className="text-sm text-foreground/55 leading-relaxed">
                    {tut.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {tut.tags.map((t) => (
                    <span key={t} className="text-[10px] font-medium px-2 py-0.5 rounded bg-background border border-border text-foreground/50">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="border-t border-border/60 pt-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    Start <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
