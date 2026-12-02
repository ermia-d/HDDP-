import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { kits } from "@/data/kits";
import { Navbar } from "@/components/landing/Navbar";

const difficultyColor: Record<string, string> = {
  Beginner: "bg-brand-green/10 text-brand-green border-brand-green/20",
  Intermediate: "bg-brand-yellow/20 text-amber-700 border-amber-200",
  Advanced: "bg-brand-coral/10 text-brand-coral border-brand-coral/20",
};

export default function Kits() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">


          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14"
          >
            <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">
              Hardware
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
              Modular Sensor Kits
            </h1>
            <p className="text-base text-foreground/60 max-w-2xl leading-relaxed">
              Plug-and-play biosensor kits for designers. Each kit ships with sample data, wiring diagrams, and code templates — no electronics background required.
            </p>
          </motion.div>

          {/* Kits grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {kits.map((kit, i) => (
              <motion.div
                key={kit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 22 } }}
                transition={{ duration: 0.22, ease: "easeOut", delay: i * 0.03 }}
              >
                  <div
                    className="group h-full flex flex-col bg-secondary/60 border border-border rounded-xl overflow-hidden hover:bg-secondary/80 hover:border-border/80 transition-all duration-200 cursor-pointer"
                    onClick={() => navigate(`/kits/${kit.id}`)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && navigate(`/kits/${kit.id}`)}
                  >

                    {/* Image */}
                    <div className="aspect-[16/9] overflow-hidden border-b border-border/60 bg-secondary/40">
                      <img
                        src={kit.image}
                        alt={kit.name}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>

                    <div className="flex flex-col flex-1 p-6">

                    {/* Top row: difficulty badge + category */}
                    <div className="flex items-center justify-between mb-5">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${difficultyColor[kit.difficulty]}`}>
                        {kit.difficulty}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">
                        {kit.category}
                      </span>
                    </div>

                    {/* Title + tagline */}
                    <div className="flex-1 mb-5">
                      <h2 className="text-base font-bold text-foreground mb-1.5 leading-snug group-hover:text-foreground/80 transition-colors">
                        {kit.name}
                      </h2>
                      <p className="text-sm text-foreground/55 leading-relaxed">
                        {kit.tagline}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {kit.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-medium px-2 py-0.5 rounded bg-background border border-border text-foreground/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Metadata */}
                    <div className="border-t border-border/60 pt-4 space-y-2 mb-5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">Sensors</span>
                        <span className="text-xs font-medium text-foreground/70">{kit.sensors.length} included</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">Data</span>
                        <span className="text-xs font-medium text-foreground/70">{kit.dataSize} · {kit.dataFormat}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">Subjects</span>
                        <span className="text-xs font-medium text-foreground/70 text-right max-w-[55%]">{kit.subjects}</span>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded bg-foreground text-background group-hover:bg-foreground/85 transition-colors">
                        View kit <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[10px] text-foreground/35">Updated {kit.updated}</span>
                    </div>

                    </div>
                  </div>
              </motion.div>
            ))}
          </div>

          {/* Contact bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 rounded-xl border border-border bg-secondary/40 px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div>
              <p className="text-sm font-semibold text-foreground mb-0.5">Need a kit for your project?</p>
              <p className="text-sm text-foreground/55">Contact the HvA Digital Life Lab to request a kit loan for your course or research project.</p>
            </div>
            <a
              href="mailto:lab@hddp.hva.nl"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
            >
              Contact the lab →
            </a>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
