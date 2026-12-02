import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Star, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

// ─── GitHub inspirations ──────────────────────────────────────────────────────

const githubRepos = [
  {
    repo: "hgraph-os/hGraph",
    description:
      "Open-source JavaScript library for visualising patient health data as a single, human-readable radial graph. Designed for clinicians and designers alike.",
    stars: 293,
    language: "JavaScript",
    topics: ["healthcare", "data-viz", "ux", "visualization", "wellness"],
    url: "https://github.com/hgraph-os/hGraph",
    relevance: "Health Data Viz",
  },
  {
    repo: "neurosity/openbci-dashboard",
    description:
      "Full-stack TypeScript app for capturing and visualising real-time OpenBCI EEG data in the browser — streaming brainwaves made approachable.",
    stars: 94,
    language: "TypeScript",
    topics: ["eeg", "openbci", "data-visualization", "neuroscience"],
    url: "https://github.com/neurosity/openbci-dashboard",
    relevance: "EEG · Brainwave",
  },
  {
    repo: "samuelclay/grove",
    description:
      "An interactive biofeedback art installation shown at Burning Man 2016. A 'forest inside your lungs' that responds to participants' breathing in real time.",
    stars: 16,
    language: "C++",
    topics: ["biofeedback", "installation", "interactive-art", "arduino"],
    url: "https://github.com/samuelclay/grove",
    relevance: "Biofeedback · Art",
  },
  {
    repo: "mirzafarangi/Lumenis_HealthAssist",
    description:
      "Personalised HRV analytics platform integrating with Polar H10. Surfaces cardiovascular metrics, sleep analysis, and recovery scoring with interactive charts.",
    stars: 10,
    language: "Swift",
    topics: ["hrv", "polar", "healthcare", "biomarkers", "sleep"],
    url: "https://github.com/mirzafarangi/Lumenis_HealthAssist",
    relevance: "HRV · Polar",
  },
  {
    repo: "hareshsuppiah/ultrahuman_dashboard",
    description:
      "Local Python web dashboard for visualising Ultrahuman ring data — sleep tracking, heart rate monitoring, and interactive health analytics via Flask.",
    stars: 7,
    language: "Python",
    topics: ["sleep-tracking", "health-dashboard", "data-visualization", "flask"],
    url: "https://github.com/hareshsuppiah/ultrahuman_dashboard",
    relevance: "Sleep · Dashboard",
  },
  {
    repo: "Kineviz/OpenBCI-WebXR-EEG",
    description:
      "Streams EEG signals into a WebXR scene built with React and Three.js — a proof-of-concept for immersive, real-time brainwave visualisation in VR.",
    stars: 5,
    language: "JavaScript",
    topics: ["eeg", "webxr", "three.js", "openbci", "vr"],
    url: "https://github.com/Kineviz/OpenBCI-WebXR-EEG",
    relevance: "EEG · WebXR",
  },
];

const LANG_COLOR: Record<string, string> = {
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  "C++": "#f34b7d",
  Swift: "#F05138",
};

// ─── Case Studies ─────────────────────────────────────────────────────────────

const featured = {
  company: "HeartBloom — HvA FDMCI",
  industry: "Wearable Health Design",
  headline: "Turning heart rate into a living, breathing interface",
  summary:
    "HeartBloom uses the HDDP biosensor kit to stream real-time PPG data and translate it into generative visual blooms. Students moved from raw sensor data to a working biofeedback installation in under three weeks.",
  metrics: [
    { label: "Weeks to prototype", value: "3" },
    { label: "Sensor channels used", value: "4" },
    { label: "Exhibition visitors", value: "200+" },
  ],
  tags: ["Biofeedback", "Generative Design", "PPG Sensor"],
};

const studies = [
  {
    company: "BioMirror — HvA FDMCI",
    industry: "Responsive Environments",
    headline: "A wall that breathes with you",
    summary:
      "BioMirror maps breathing rate from a chest-strap sensor onto a soft-actuated wall panel — the installation responds to visitors' breath in near real-time, creating an empathic spatial experience.",
    metrics: [
      { label: "Latency", value: "<80ms" },
      { label: "Panels", value: "24" },
      { label: "Accuracy", value: "96%" },
    ],
    tags: ["Breathing", "Soft Actuators", "TouchDesigner"],
  },
  {
    company: "SleepScape — HvA FDMCI",
    industry: "Sleep Health Design",
    headline: "Designing with eight hours of data",
    summary:
      "Students used the HDDP sleep dataset (actigraphy + HRV) to build a personal sleep diary that surfaces patterns as hand-drawn-style data portraits, helping wearers understand their own rest.",
    metrics: [
      { label: "Nights", value: "180" },
      { label: "Dimensions", value: "6" },
      { label: "Avg session", value: "12 min" },
    ],
    tags: ["Sleep Data", "Data Portrait", "PhysioNet"],
  },
  {
    company: "NeuralCanvas — HvA FDMCI",
    industry: "EEG + Generative Art",
    headline: "Painting with brainwaves",
    summary:
      "NeuralCanvas connects a consumer EEG headset to a p5.js canvas through the HDDP Python bridge. Alpha and theta band power drive brush strokes, yielding a new drawing with every mental state.",
    metrics: [
      { label: "EEG channels", value: "8" },
      { label: "Framerate", value: "30 fps" },
      { label: "Onboarding", value: "15 min" },
    ],
    tags: ["EEG", "Generative Art", "Python"],
  },
  {
    company: "PulseMap — HvA × A+N Studio",
    industry: "Urban Health Sensing",
    headline: "Mapping stress across a city block",
    summary:
      "Participants wore HDDP skin-conductance sensors on a guided walk through Amsterdam. The resulting dataset, overlaid on a map, revealed micro-stress hotspots invisible to city planners.",
    metrics: [
      { label: "Participants", value: "32" },
      { label: "Samples", value: "2.4M" },
      { label: "Hotspots", value: "11" },
    ],
    tags: ["EDA", "Urban Data", "Participatory"],
  },
  {
    company: "BreathCoach — HvA FDMCI",
    industry: "Stress & Wellbeing",
    headline: "A quiet coach in your pocket",
    summary:
      "BreathCoach pairs the HDDP chest-strap sensor with a minimal iOS UI to detect elevated respiratory rate and prompt paced-breathing exercises — fully on-device, no cloud.",
    metrics: [
      { label: "Accuracy", value: "94%" },
      { label: "Stress reduction", value: "28%" },
      { label: "Battery", value: "9 hrs" },
    ],
    tags: ["On-Device", "Breathing", "iOS"],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

type Tab = "github" | "case-studies";

export function CaseStudies() {
  const [tab, setTab] = useState<Tab>("github");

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
            className="mb-10"
          >
            <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">
              Projects · Community
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
              Inspirations
            </h1>
            <p className="text-base text-foreground/60 max-w-2xl leading-relaxed">
              Open-source projects from the community and real student work from HvA — all turning health data into meaningful experiences.
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-1 mb-10 border-b border-border">
            {([
              { id: "github", label: "GitHub Projects" },
              { id: "case-studies", label: "Case Studies" },
            ] as { id: Tab; label: string }[]).map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2.5 text-sm font-medium transition-colors relative ${
                  tab === t.id
                    ? "text-foreground"
                    : "text-foreground/45 hover:text-foreground/70"
                }`}
              >
                {t.label}
                {tab === t.id && (
                  <motion.div
                    layoutId="tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">

            {/* ── GitHub tab ── */}
            {tab === "github" && (
              <motion.div
                key="github"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {githubRepos.map((repo, i) => (
                    <motion.div
                      key={repo.repo}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 22 } }}
                      transition={{ duration: 0.2, ease: "easeOut", delay: i * 0.04 }}
                      className="group flex flex-col bg-secondary/60 border border-border rounded-xl p-6 hover:bg-secondary/80 hover:border-border/80 transition-all duration-200"
                    >
                      {/* Relevance tag + meta */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/55">
                          {repo.relevance}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-foreground/60 font-medium">
                          <Star className="w-3.5 h-3.5" />
                          {repo.stars}
                        </div>
                      </div>

                      {/* Repo name */}
                      <p className="text-sm font-mono font-semibold text-foreground mb-3 truncate">
                        {repo.repo}
                      </p>

                      {/* Description */}
                      <p className="text-sm text-foreground/75 leading-relaxed flex-1 mb-5">
                        {repo.description}
                      </p>

                      {/* Topics */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {repo.topics.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-medium px-2 py-0.5 rounded bg-background border border-border text-foreground/65"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="border-t border-border/60 pt-4 flex items-center justify-between gap-3">
                        {/* Language */}
                        <span className="flex items-center gap-1.5 text-xs text-foreground/65 font-medium">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ background: LANG_COLOR[repo.language] ?? "#888" }}
                          />
                          {repo.language}
                        </span>

                        {/* CTA button */}
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded border border-foreground/30 text-foreground hover:bg-foreground hover:text-background transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          View on GitHub
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <p className="mt-8 text-xs text-foreground/50 text-center">
                  Star counts as of June 2026
                </p>
              </motion.div>
            )}

            {/* ── Case Studies tab ── */}
            {tab === "case-studies" && (
              <motion.div
                key="case-studies"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                {/* Featured */}
                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut", delay: 0.05 }}
                  className="mb-12 rounded-xl border border-border bg-secondary/60 overflow-hidden"
                >
                  <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-2/5 p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-border/60 flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">
                          Featured · {featured.industry}
                        </p>
                        <h2 className="text-2xl font-bold text-foreground mb-3 leading-snug">
                          {featured.headline}
                        </h2>
                        <p className="text-sm text-foreground/60 leading-relaxed">
                          {featured.summary}
                        </p>
                      </div>
                      <div className="mt-8">
                        <a
                          href="#"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
                        >
                          Read the full story <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                    <div className="flex-1 p-8 lg:p-10">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-6">
                        {featured.company} — key results
                      </p>
                      <div className="grid grid-cols-3 gap-6 mb-8 border-t border-border/60 pt-6">
                        {featured.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="text-2xl font-bold text-foreground mb-1">{m.value}</p>
                            <p className="text-xs text-foreground/55">{m.label}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {featured.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-medium px-2 py-0.5 rounded bg-background border border-border text-foreground/50"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {studies.map((s, i) => (
                    <motion.a
                      key={s.company}
                      href="#"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 22 } }}
                      transition={{ duration: 0.22, ease: "easeOut", delay: i * 0.03 }}
                      className="group h-full flex flex-col bg-secondary/60 border border-border rounded-xl p-6 hover:bg-secondary/80 hover:border-border/80 transition-all duration-200"
                    >
                      <div className="mb-5">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-1">
                          {s.industry}
                        </p>
                        <p className="text-xs text-foreground/40">{s.company}</p>
                      </div>

                      <div className="flex-1 mb-5">
                        <h3 className="text-base font-bold text-foreground mb-1.5 leading-snug group-hover:text-foreground/80 transition-colors">
                          {s.headline}
                        </h3>
                        <p className="text-sm text-foreground/55 leading-relaxed">
                          {s.summary}
                        </p>
                      </div>

                      <div className="border-t border-border/60 pt-4 grid grid-cols-3 gap-3 mb-5">
                        {s.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="text-base font-bold text-foreground leading-none mb-1">{m.value}</p>
                            <p className="text-[10px] text-foreground/45 leading-tight">{m.label}</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1.5">
                          {s.tags.slice(0, 2).map((t) => (
                            <span
                              key={t}
                              className="text-[10px] font-medium px-2 py-0.5 rounded bg-background border border-border text-foreground/50"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <ArrowRight className="w-4 h-4 text-foreground/35 group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Contact bar */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="mt-16 rounded-xl border border-border bg-secondary/40 px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-0.5">Built something with HDDP?</p>
                    <p className="text-sm text-foreground/55">Share your project to be featured in our next round of case studies.</p>
                  </div>
                  <a
                    href="mailto:lab@hddp.hva.nl?subject=Case study submission"
                    className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
                  >
                    Submit your project →
                  </a>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>

      <Footer />
    </div>
  );
}
