import { motion } from "framer-motion";

const phases = [
  {
    num: "01",
    period: "Mar – Apr 2026",
    title: "Plan & Co-Design",
    desc: "User requirements, sensor selection, and data management — mapped with design practitioners and students.",
    tag: "Research",
  },
  {
    num: "02",
    period: "May – Jun 2026",
    title: "Collect & Prepare Datasets",
    desc: "Sleep, fitness, and HRV datasets cleaned, structured in design-friendly JSON, and documented.",
    tag: "Data",
  },
  {
    num: "03",
    period: "Jul – Nov 2026",
    title: "Build the Sensor Kits",
    desc: "Modular Arduino and Raspberry Pi kits with real-time data flowing into Processing, TouchDesigner, and the web.",
    tag: "Hardware",
  },
  {
    num: "04",
    period: "Dec 2026 – Feb 2027",
    title: "Launch & Disseminate",
    desc: "Unified platform, pilot workshops with students, and a fully open-source codebase for others to build on.",
    tag: "Launch",
  },
];

export function FourPillars() {
  return (
    <section className="py-24 px-6 lg:px-8 border-y border-border">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 md:gap-20 items-start">

        {/* Left: bold statement */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="md:sticky md:top-24"
        >
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground mb-4">
            Four phases, co-designed with the people who'll actually use it.
          </h2>
          <p className="text-sm text-foreground/50 leading-relaxed">
            March 2026 through February 2027
          </p>
        </motion.div>

        {/* Right: row list */}
        <div>
          {phases.map((phase, i) => (
            <motion.div
              key={phase.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
            >
              {i === 0 && <div className="border-t border-border" />}
              <div className="group py-5 flex items-start justify-between gap-6 cursor-default hover:bg-secondary/40 -mx-4 px-4 transition-colors duration-150 rounded">
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/30">
                      {phase.num}
                    </span>
                    <p className="text-base font-bold text-foreground leading-snug">
                      {phase.title}
                    </p>
                  </div>
                  <p className="text-sm text-foreground/50 leading-relaxed pl-[calc(10px+0.75rem)]">
                    {phase.desc}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0 pt-0.5">
                  <span className="text-sm text-foreground/50 font-medium">{phase.tag}</span>
                  <span className="text-xs text-foreground/30">{phase.period}</span>
                </div>
              </div>
              <div className="border-t border-border" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
