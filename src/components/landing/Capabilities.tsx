import { motion } from "framer-motion";

const pillars = [
  {
    category: "Datasets",
    type: "Open Data",
    title: "Curated Health Datasets",
    desc: "Ready-to-use datasets on sleep, physical activity, heart rate variability, and chronic stress — cleaned, structured in design-friendly JSON, and documented so you can focus on designing, not wrangling data.",
    cta: "Browse datasets →",
    sources: "PhysioNet · Kaggle · Open Humans",
    tags: ["HRV", "Sleep", "EEG", "Activity", "Stress", "ECG"],
    href: "/datasets",
  },
  {
    category: "Hardware",
    type: "Sensor Kits",
    title: "Modular Sensor Kits",
    desc: "Plug-and-play biosensor modules for heart rate, breathing, and motion. Built on Arduino and Raspberry Pi with LED and actuator outputs, so you can create interactive experiences without advanced electronics skills.",
    cta: "Explore kits →",
    sources: "Arduino · Raspberry Pi · Oura · Fitbit",
    tags: ["Heart Rate", "Motion", "Breathing", "Wearable", "BLE"],
    href: "/kits",
  },
  {
    category: "Software",
    type: "Code Templates",
    title: "Software algorithms & resources",
    desc: "Code templates and examples in Processing, TouchDesigner, and the web — covering real-time sensor data, interactive visualizations, and integration with commercial wearable APIs.",
    cta: "View resources →",
    sources: "Processing · TouchDesigner · p5.js",
    tags: ["Processing", "TouchDesigner", "p5.js", "Python", "Arduino"],
    href: "/resources",
  },
];

export function Capabilities() {
  return (
    <section className="py-24 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <h2 className="text-2xl font-bold tracking-tight text-foreground">What we offer</h2>
        </motion.div>

        {/* Cards grid — Anthropic neutral card style */}
        <div className="grid md:grid-cols-3 gap-4">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              className="flex flex-col bg-secondary/60 border border-border rounded-xl p-6 hover:bg-secondary/80 transition-colors duration-200"
            >
              {/* Top: title + description */}
              <div className="flex-1 mb-4">
                <h3 className="text-base font-bold text-foreground mb-2 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-medium px-2 py-0.5 rounded bg-background border border-border text-foreground/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA — dark button like Anthropic */}
              <a
                href={pillar.href}
                className="inline-flex items-center text-sm font-semibold px-4 py-2 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors self-start"
              >
                {pillar.cta}
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
