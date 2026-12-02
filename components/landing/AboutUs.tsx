import { motion } from "framer-motion";

export function AboutUs() {
  return (
    <section className="py-24 px-6 lg:px-8 border-y border-border bg-secondary/30">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 md:gap-20 items-start">

        {/* Left: pull quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="md:sticky md:top-24"
        >
          <p className="font-display-serif text-[clamp(1.5rem,2.5vw,2rem)] leading-snug text-foreground/80">
            "What if health data didn't just live in spreadsheets, but came to life through interactive objects and immersive spaces?"
          </p>
          <footer className="mt-4 text-xs font-semibold uppercase tracking-widest text-foreground/35">
            Why we built HDDP
          </footer>
        </motion.blockquote>

        {/* Right: body + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          className="space-y-5"
        >
          <h2 className="text-2xl font-bold tracking-tight text-foreground leading-snug">
            Bridging design intent and technical reality.
          </h2>

          <p className="text-sm text-foreground/60 leading-relaxed">
            Designers want to create health interventions that are compelling, motivating, and capable of sustaining long-term use. But the technical complexity of biosensors, data pipelines, and firmware toolchains creates a gap between what designers envision and what they can actually build.
          </p>
          <p className="text-sm text-foreground/60 leading-relaxed">
            HDDP closes that gap. By providing accessible sensor toolkits, shared datasets, and design-oriented software resources, we lower the entry barrier so that design practitioners — regardless of technical background — can move beyond speculative concepts toward rapid, real-world prototyping.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="#"
              className="inline-flex items-center justify-center text-sm font-semibold px-5 py-2.5 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
            >
              Read the project plan →
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center text-sm font-medium px-5 py-2.5 rounded border border-border text-foreground hover:bg-background/60 transition-colors"
            >
              Meet the team
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
