import { Link } from "wouter";
import { motion } from "framer-motion";
import { MessageSquare, Github, Twitter, Rss, ArrowRight, Star, GitFork, Globe } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

const SlackIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
  </svg>
);

const stats = [
  { label: "Members", value: "480+" },
  { label: "GitHub stars", value: "1.2k" },
  { label: "Institutions", value: "12" },
  { label: "Projects", value: "90+" },
];

const channels = [
  { name: "#general",          desc: "Introductions and community news" },
  { name: "#biosensors",       desc: "Sensor setup, wiring, calibration" },
  { name: "#data-datasets",    desc: "Finding and annotating health datasets" },
  { name: "#project-showcase", desc: "Share prototypes and get feedback" },
  { name: "#project-updates",  desc: "HDDP platform and kit announcements" },
  { name: "#collaborate",      desc: "Open calls, partnerships, research" },
];

const links = [
  { icon: Github,  label: "GitHub",   desc: "Open-source templates, Arduino sketches, and Processing patches.", cta: "View on GitHub" },
  { icon: Twitter, label: "Twitter",  desc: "Follow @HDDP_HvA for project updates, showcases, and events.",     cta: "Follow @HDDP_HvA" },
  { icon: Rss,     label: "Blog",     desc: "Research reflections, design process write-ups, and deep dives.",  cta: "Read the blog" },
  { icon: Globe,   label: "Forum",    desc: "Long-form discussions on health data and biosensor design.",       cta: "Browse forum" },
];

const events = [
  { date: "May 22, 2026", title: "Live workshop: Building your first biosensor visualisation", type: "Workshop" },
  { date: "Jun 10, 2026", title: "HDDP office hours — Sensor kit Q&A with the research team",  type: "Office Hours" },
  { date: "Sep 18, 2026", title: "HDDP Open Studio 2026 — Student project exhibition",         type: "Exhibition" },
];

export function Community() {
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
            className="mb-12"
          >
            <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">
              Built together, learned together
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
              Community
            </h1>
            <p className="text-base text-foreground/60 max-w-2xl leading-relaxed">
              Designers, researchers, and students across 12 institutions exploring what it means to design with body data. Share your work, ask questions, and shape the future of health-data design.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 22 } }}
                transition={{ duration: 0.3, ease: "easeOut", delay: i * 0.07 }}
                className="bg-secondary/60 border border-border rounded-xl px-5 py-4"
              >
                <p className="text-2xl font-bold text-foreground mb-0.5">{s.value}</p>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Slack CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut", delay: 0.05 }}
            className="mb-12 rounded-xl border border-border bg-foreground text-background overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row gap-10 p-8 lg:p-10">
              <div className="flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-background/40 mb-3 flex items-center gap-2">
                  <SlackIcon /> Slack
                </p>
                <h2 className="text-2xl font-bold mb-3 leading-snug">
                  Join our Slack workspace
                </h2>
                <p className="text-sm text-background/65 leading-relaxed mb-6 max-w-lg">
                  Real-time help, project feedback, and conversations with the researchers and designers building with HDDP. Jump into any topic channel — from biosensor wiring to generative data visualisation.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded bg-background text-foreground hover:bg-background/90 transition-colors"
                >
                  <SlackIcon /> Join the HDDP Slack <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="w-full lg:w-80 bg-background/5 border border-background/10 rounded-xl p-5 space-y-3">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-background/40 mb-2">
                  Popular channels
                </p>
                {channels.map((c) => (
                  <div key={c.name} className="flex items-start gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-background/40 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-background leading-tight">{c.name}</p>
                      <p className="text-xs text-background/55 leading-tight mt-0.5">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Other links */}
          <section className="mb-12">
            <h2 className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-5">
              More ways to connect
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href="#"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 22 } }}
                  transition={{ duration: 0.22, ease: "easeOut", delay: i * 0.03 }}
                  className="group flex flex-col bg-secondary/60 border border-border rounded-xl p-6 hover:bg-secondary/80 hover:border-border/80 transition-all duration-200"
                >
                  <div className="w-9 h-9 rounded-lg bg-background border border-border flex items-center justify-center mb-4">
                    <l.icon className="w-4 h-4 text-foreground/60" />
                  </div>
                  <p className="text-sm font-bold text-foreground mb-1.5">{l.label}</p>
                  <p className="text-xs text-foreground/55 leading-relaxed flex-1 mb-4">{l.desc}</p>
                  <p className="text-xs font-semibold text-foreground/70 flex items-center gap-1 group-hover:text-foreground transition-colors">
                    {l.cta} <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </p>
                </motion.a>
              ))}
            </div>
          </section>

          {/* GitHub strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mb-12 rounded-xl border border-border bg-secondary/60 px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-lg bg-background border border-border flex items-center justify-center shrink-0">
                <Github className="w-5 h-5 text-foreground/70" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground mb-0.5">hddp-hva / platform</p>
                <p className="text-sm text-foreground/55 mb-1.5">Open-source templates, sensor drivers, and data tools. MIT licensed.</p>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 text-xs text-foreground/45">
                    <Star className="w-3 h-3" /> 1,248
                  </span>
                  <span className="flex items-center gap-1 text-xs text-foreground/45">
                    <GitFork className="w-3 h-3" /> 187
                  </span>
                </div>
              </div>
            </div>
            <a
              href="#"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
            >
              View on GitHub <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* Events */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">
                Upcoming events
              </h2>
              <a href="#" className="text-xs font-semibold text-foreground/55 hover:text-foreground flex items-center gap-1 transition-colors">
                View all <ArrowRight className="w-3 h-3" />
              </a>
            </div>
            <div className="rounded-xl border border-border bg-secondary/60 divide-y divide-border/60 overflow-hidden">
              {events.map((e) => {
                const [month, day] = e.date.split(" ");
                return (
                  <a
                    key={e.title}
                    href="#"
                    className="group flex items-center justify-between gap-4 px-6 py-4 hover:bg-secondary/80 transition-colors"
                  >
                    <div className="flex items-center gap-5 min-w-0">
                      <div className="text-center w-14 shrink-0 rounded-lg bg-background border border-border py-2">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/40 leading-none">{month}</p>
                        <p className="text-lg font-bold text-foreground leading-tight mt-1">{day.replace(",", "")}</p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-1">
                          {e.type}
                        </p>
                        <p className="text-sm font-semibold text-foreground leading-snug truncate">
                          {e.title}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-foreground/30 group-hover:text-foreground group-hover:translate-x-0.5 transition-all shrink-0" />
                  </a>
                );
              })}
            </div>
          </section>

          {/* Join CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="rounded-xl border border-border bg-secondary/40 px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div>
              <p className="text-sm font-semibold text-foreground mb-0.5">480+ designers & researchers already inside</p>
              <p className="text-sm text-foreground/55">Free and open to everyone curious about health-data design.</p>
            </div>
            <a
              href="#"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
            >
              <SlackIcon /> Join the community
            </a>
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
