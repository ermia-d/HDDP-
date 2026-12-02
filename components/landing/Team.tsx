import { motion } from "framer-motion";
import { Link } from "wouter";
import teamAlex from "@/assets/team-alex.png";
import teamSarah from "@/assets/team-sarah.png";
import teamMarcus from "@/assets/team-marcus.png";

const members = [
  {
    name: "Bin Yu",
    role: "Principal Researcher",
    affiliation: "HvA Digital Life Lab",
    image: teamAlex,
    linkedin: "#",
    photoHeight: "h-[440px]",
    topOffset: "mt-6",
  },
  {
    name: "Somaya Ben Allouch",
    role: "Research Lead",
    affiliation: "HvA FDMCI",
    image: teamSarah,
    linkedin: "#",
    photoHeight: "h-[280px]",
    topOffset: "mt-28",
  },
  {
    name: "Design Technologist",
    role: "Junior Researcher",
    affiliation: "HvA Digital Life Lab",
    image: teamMarcus,
    linkedin: "#",
    photoHeight: "h-[520px]",
    topOffset: "mt-0",
  },
];

export function Team() {
  return (
    <section className="py-24 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-end justify-between mb-16"
        >
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Our people</h2>
          <Link href="/team" className="text-sm font-medium text-foreground/50 hover:text-foreground transition-colors">
            HvA Digital Life Research Group →
          </Link>
        </motion.div>

        {/* Staggered portrait grid */}
        <div className="grid grid-cols-3 gap-8 items-start pb-8">
          {members.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
              className={`group ${member.topOffset}`}
            >
              {/* Portrait photo */}
              <div className={`relative overflow-hidden rounded-2xl ${member.photoHeight} w-full mb-5`}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>

              {/* Text */}
              <div>
                <h3 className="text-lg font-bold text-foreground leading-snug">{member.name}</h3>
                <p className="text-sm text-foreground/55 mt-0.5">{member.role}</p>
                <p className="text-xs text-foreground/30 mt-0.5">{member.affiliation}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
