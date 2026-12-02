import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    category: "Research Project",
    title: "HeartBloom",
    desc: "A metaphorical stress visualization that translates heart rate variability into a blooming flower — designed to make biofeedback feel emotionally resonant rather than clinical.",
    credit: "Yu, B. & Arents, R.",
    source: "Leonardo, 2020",
    link: "#",
    placeholder: false,
    preview: (
      <svg width="100%" height="100%" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="hsl(35 20% 88%)" />
        {[0,1,2,3,4,5,6,7].map((i) => {
          const angle = (i / 8) * Math.PI * 2;
          const cx = 200 + 60 * Math.cos(angle);
          const cy = 110 + 60 * Math.sin(angle);
          return <ellipse key={i} cx={cx} cy={cy} rx="22" ry="36"
            transform={`rotate(${(i/8)*360} ${cx} ${cy})`}
            fill="hsl(0 50% 72%)" fillOpacity="0.35" stroke="hsl(0 40% 55%)" strokeWidth="0.8" strokeOpacity="0.5" />;
        })}
        <circle cx="200" cy="110" r="18" fill="hsl(0 50% 72%)" fillOpacity="0.6" />
        <circle cx="200" cy="110" r="8" fill="hsl(0 40% 55%)" fillOpacity="0.8" />
        {[0,1,2,3,4,5,6,7,8,9,10,11].map((i) => {
          const angle = (i / 12) * Math.PI * 2;
          return <circle key={i} cx={200 + 90 * Math.cos(angle)} cy={110 + 90 * Math.sin(angle)}
            r="2.5" fill="hsl(0 40% 55%)" fillOpacity="0.3" />;
        })}
      </svg>
    ),
  },
  {
    category: "Research Project",
    title: "BioMirror / LivingSurface",
    desc: "A tangible biofeedback interface where physical surfaces change shape in response to biosensor data — exploring embodied, non-screen ways to present personal health information.",
    credit: "Yu et al.",
    source: "TEI Conference, 2016",
    link: "#",
    placeholder: false,
    preview: (
      <svg width="100%" height="100%" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="hsl(220 20% 88%)" />
        {Array.from({ length: 9 }).map((_, col) =>
          Array.from({ length: 5 }).map((_, row) => {
            const x = 44 + col * 36;
            const y = 30 + row * 36;
            const h = 8 + Math.abs(Math.sin((col + row) * 0.9)) * 14;
            return <rect key={`${col}-${row}`} x={x - 10} y={y - h / 2} width="20" height={h}
              rx="3" fill="hsl(220 50% 60%)" fillOpacity={0.25 + Math.abs(Math.sin((col + row) * 0.7)) * 0.2} />;
          })
        )}
        <path d="M44 110 C100 60 150 160 200 90 C250 20 300 150 356 110" stroke="hsl(220 50% 50%)" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
        <path d="M44 130 C100 80 150 180 200 110 C250 40 300 170 356 130" stroke="hsl(220 50% 50%)" strokeWidth="1" strokeOpacity="0.25" fill="none" />
      </svg>
    ),
  },
  {
    category: "Research Project",
    title: "Physikit",
    desc: "A set of physical data physicalizations — small cubes that light up, vibrate, and rotate in response to personal health streams including step count, heart rate, and sleep quality — making data tangible without a screen.",
    credit: "Helmes, J. et al.",
    source: "CHI Conference, 2016",
    link: "#",
    placeholder: false,
    preview: (
      <svg width="100%" height="100%" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="hsl(40 18% 87%)" />
        {[0,1,2,3,4,5,6,7,8].map((i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const cx = 124 + col * 52;
          const cy = 44 + row * 52;
          const size = 28 + [8,14,6,18,10,20,4,16,12][i];
          const op = 0.18 + [0.3,0.5,0.2,0.6,0.35,0.65,0.15,0.5,0.4][i];
          return (
            <g key={i}>
              <rect x={cx - size/2} y={cy - size/2} width={size} height={size} rx="4"
                fill="hsl(35 40% 55%)" fillOpacity={op} />
              <rect x={cx - size/2} y={cy - size/2} width={size} height={size} rx="4"
                stroke="hsl(35 30% 45%)" strokeWidth="0.75" strokeOpacity={op * 0.8} fill="none" />
            </g>
          );
        })}
        <path d="M90 180 Q200 140 310 180" stroke="hsl(35 25% 50%)" strokeWidth="1" strokeOpacity="0.3" fill="none" />
      </svg>
    ),
  },
];

export function Discovery() {
  return (
    <section className="py-24 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-end justify-between mb-10"
        >
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            What's possible
          </h2>
          <a href="#" className="text-sm font-medium text-foreground/50 hover:text-foreground flex items-center gap-1 transition-colors">
            See all projects <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <motion.a
              key={i}
              href={project.link}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              className={`group block bg-secondary/60 border border-border rounded-xl overflow-hidden hover:bg-secondary/80 transition-colors duration-200 ${project.placeholder ? "border-dashed" : ""}`}
            >
              {/* Image preview area */}
              <div className="w-full h-[190px] overflow-hidden">
                {project.preview}
              </div>

              {/* Card body */}
              <div className="p-5">
                <h3 className="text-base font-bold text-foreground mb-2 leading-snug group-hover:text-foreground/80 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-foreground/55 leading-relaxed mb-5 line-clamp-3">
                  {project.desc}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-border/60">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded bg-foreground/10 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-foreground/40" />
                    </div>
                    <span className="text-xs font-medium text-foreground/50">{project.credit}</span>
                  </div>
                  <span className="text-xs text-foreground/35">{project.source}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
