import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { Download, Cpu, Mail, ArrowLeft } from "lucide-react";
import { kits } from "@/data/kits";
import { Navbar } from "@/components/landing/Navbar";

const difficultyColor: Record<string, string> = {
  Beginner: "bg-brand-green/10 text-brand-green border-brand-green/20",
  Intermediate: "bg-brand-yellow/20 text-amber-700 border-amber-200",
  Advanced: "bg-brand-coral/10 text-brand-coral border-brand-coral/20",
};

export default function KitDetail() {
  const { id } = useParams<{ id: string }>();
  const kit = kits.find((k) => k.id === id);

  if (!kit) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-foreground/40 text-sm mb-4">Kit not found</p>
            <Link href="/kits" className="text-sm font-semibold underline underline-offset-4">
              Back to all kits
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">


          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mb-12"
          >
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${difficultyColor[kit.difficulty]}`}>
                {kit.difficulty}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">
                {kit.category}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-3">
              {kit.name}
            </h1>
            <p className="text-lg text-foreground/55 mb-6 leading-relaxed">
              {kit.tagline}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {kit.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-medium px-2 py-0.5 rounded bg-secondary border border-border text-foreground/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut", delay: 0.03 }}
            className="mb-12 rounded-2xl overflow-hidden border border-border bg-secondary/40"
          >
            <img
              src={kit.image}
              alt={kit.name}
              className="w-full h-auto object-cover"
            />
          </motion.div>

          {/* Description */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut", delay: 0.04 }}
            className="mb-12"
          >
            <h2 className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-4">
              About this kit
            </h2>
            <p className="text-base text-foreground/70 leading-relaxed">
              {kit.description}
            </p>
          </motion.section>

          {/* Sensors */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut", delay: 0.06 }}
            className="mb-12"
          >
            <h2 className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-5">
              Sensors in this kit
            </h2>
            <div className="space-y-3">
              {kit.sensors.map((sensor, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut", delay: 0.08 + i * 0.02 }}
                  className="bg-secondary/60 border border-border rounded-xl p-5"
                >
                  <div className="flex items-start gap-5">
                    <div className="mt-0.5 flex-shrink-0 w-24 h-24 rounded-lg bg-background border border-border overflow-hidden flex items-center justify-center">
                      {sensor.image ? (
                        <img
                          src={sensor.image}
                          alt={sensor.name}
                          className="w-full h-full object-contain p-1.5"
                          loading="lazy"
                        />
                      ) : (
                        <Cpu className="w-5 h-5 text-foreground/40" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                        <p className="text-sm font-bold text-foreground">{sensor.name}</p>
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">
                          {sensor.type}
                        </span>
                      </div>
                      <p className="text-sm text-foreground/60 leading-relaxed">{sensor.description}</p>
                      {sensor.range && (
                        <p className="text-xs text-foreground/40 mt-1.5">
                          <span className="font-semibold uppercase tracking-widest text-[10px]">Range</span>
                          {" "}· {sensor.range}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* What's included */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut", delay: 0.08 }}
            className="mb-12"
          >
            <h2 className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-5">
              What's included
            </h2>
            <div className="bg-secondary/60 border border-border rounded-xl divide-y divide-border/60">
              {kit.components.map((component, i) => (
                <div key={i} className="flex items-center gap-3 px-5 py-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/20 flex-shrink-0" />
                  <span className="text-sm text-foreground/70">{component}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Download raw data */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut", delay: 0.1 }}
            className="mb-5"
          >
            <h2 className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-5">
              Sample data
            </h2>
            <div className="bg-secondary/60 border border-border rounded-xl p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 mb-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-1">Format</p>
                  <p className="text-sm font-medium text-foreground/80">{kit.dataFormat}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-1">Size</p>
                  <p className="text-sm font-medium text-foreground/80">{kit.dataSize}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-1">Sample rate</p>
                  <p className="text-sm font-medium text-foreground/80">{kit.sampleRate}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-1">Subjects</p>
                  <p className="text-sm font-medium text-foreground/80">{kit.subjects}</p>
                </div>
              </div>
              <a
                href={kit.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download raw data
              </a>
            </div>
          </motion.section>

          {/* Contact the lab */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut", delay: 0.12 }}
          >
            <div className="rounded-xl border border-border bg-foreground text-background px-8 py-7">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-background/40 mb-2">
                    Get the physical kit
                  </p>
                  <p className="text-base font-bold mb-1">Request from the HvA Digital Life Lab</p>
                  <p className="text-sm text-background/60 leading-relaxed max-w-md">
                    Students and researchers at HvA can borrow the <strong className="text-background/90">{kit.name}</strong> for their project. Contact the lab to check availability and arrange a pickup.
                  </p>
                </div>
                <a
                  href={`mailto:lab@hddp.hva.nl?subject=Kit request: ${encodeURIComponent(kit.name)}&body=Hi,%0D%0A%0D%0AI'd like to request the ${encodeURIComponent(kit.name)} for my project.%0D%0A%0D%0AProject description:%0D%0A%0D%0AThanks`}
                  className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded bg-background text-foreground hover:bg-background/90 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Contact the lab →
                </a>
              </div>
            </div>
          </motion.section>

          {/* Back link */}
          <div className="mt-10">
            <Link
              href="/kits"
              className="inline-flex items-center gap-1.5 text-sm text-foreground/40 hover:text-foreground/70 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to all kits
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}
