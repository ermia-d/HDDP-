import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    label: "Explore",
    title: "Pick a health theme",
    desc: "Choose from sleep, stress, breathing, or activity. Browse the curated datasets and get a feel for what the data actually looks like.",
  },
  {
    num: "02",
    label: "Sense",
    title: "Connect a sensor kit",
    desc: "Snap in a modular biosensor — no soldering. Real-time data starts streaming immediately into your design software of choice.",
  },
  {
    num: "03",
    label: "Prototype",
    title: "Build your intervention",
    desc: "Use our code templates in Processing, TouchDesigner, or the web to quickly wire data to visuals, sound, or physical actuators.",
  },
  {
    num: "04",
    label: "Evaluate",
    title: "Test with real people",
    desc: "Put your prototype in front of users and iterate. HDDP is designed for fast, repeated design cycles — not one-and-done demos.",
  },
];

export function Workflow() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-secondary/30 border-y border-border">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            How it works
          </h2>
        </motion.div>

        {/* 4-column cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
              className="bg-background flex flex-col p-7 gap-4 hover:bg-secondary/40 transition-colors duration-200"
            >
              {/* Number + label row */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-foreground/30">
                  {step.num}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-foreground/40">
                  {step.label}
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-border" />

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-base font-bold text-foreground mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-foreground/55 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
