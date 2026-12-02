import { motion } from "framer-motion";

const stats = [
  { value: "7",   label: "sensor kits" },
  { value: "20+", label: "curated datasets" },
  { value: "15+", label: "case studies" },
  { value: "10+", label: "tutorials" },
];

const partners = [
  "TU Eindhoven", "University of Amsterdam", "Vrije Universiteit", "Utrecht University",
  "Weam.ai", "Hipper", "Reade", "Omring",
];

export function Partnerships() {
  return (
    <section className="bg-secondary/30 border-y border-border">
      {/* Stats */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-14">
        <div className="flex flex-row flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 120, damping: 20, delay: i * 0.07 }}
              className="flex items-baseline gap-3"
            >
              <span className="text-2xl sm:text-3xl font-bold text-foreground font-mono tabular-nums">{stat.value}</span>
              <span className="text-base sm:text-lg text-muted-foreground">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Partners */}
      <div className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground/70 mb-6">
            Collaborating with
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4"
          >
            {partners.map((p, i) => (
              <motion.span
                key={p}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="text-sm font-bold text-muted-foreground/50 hover:text-muted-foreground transition-colors cursor-default select-none"
              >
                {p}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
