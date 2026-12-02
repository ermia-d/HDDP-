import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import teamAlex from "@/assets/team-alex.png";
import teamSarah from "@/assets/team-sarah.png";
import teamMarcus from "@/assets/team-marcus.png";
import teamPriya from "@/assets/team-priya.png";
import teamJames from "@/assets/team-james.png";
import teamElena from "@/assets/team-elena.png";

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const leadership = [
  {
    name: "Bin Yu",
    role: "Project Lead & Design Researcher",
    bio: "Leads the HDDP initiative at HvA's Digital Life Research Group. Bin's work sits at the intersection of biosensing, interaction design, and health communication — making complex physiological data legible and meaningful for designers.",
    image: teamAlex,
    linkedin: "#",
  },
  {
    name: "Somaya Ben Allouch",
    role: "Research Supervisor",
    bio: "Professor at HvA and research supervisor for HDDP. Somaya specialises in human-centred design for health technology, with a focus on how people relate to wearable and ambient sensing systems.",
    image: teamSarah,
    linkedin: "#",
  },
  {
    name: "Design Technologist",
    role: "Junior Researcher & Platform Developer",
    bio: "Builds and maintains the HDDP sensor kits, software templates, and dataset pipeline. Bridges the gap between research ambition and practical usability for students who are new to working with body data.",
    image: teamMarcus,
    linkedin: "#",
  },
];

const collaborators = [
  {
    name: "FDMCI Faculty",
    role: "Faculty of Digital Media & Creative Industries",
    bio: "HDDP is embedded within FDMCI's Bachelor of Communication & Multimedia Design programme, providing the student design community with hands-on access to the platform each semester.",
    image: teamPriya,
    linkedin: "#",
  },
  {
    name: "TU/e Industrial Design",
    role: "Academic Partner",
    bio: "The Industrial Design department at Eindhoven University of Technology contributes sensor design expertise and co-develops advanced kit hardware that pushes beyond standard consumer wearables.",
    image: teamJames,
    linkedin: "#",
  },
  {
    name: "A+N Studio",
    role: "Creative Industry Partner",
    bio: "Amsterdam design studio A+N Studio collaborates on real-world briefs where HDDP students design biosensor-driven experiences for public and commercial contexts.",
    image: teamElena,
    linkedin: "#",
  },
];

function MemberCard({ member, i }: { member: typeof leadership[0]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 22 } }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.3, ease: "easeOut", delay: i * 0.04 }}
      className="group flex flex-col bg-secondary/60 border border-border rounded-xl overflow-hidden hover:bg-secondary/80 hover:border-border/80 transition-all duration-200"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-background border-b border-border/60">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500 ease-out"
        />
        <a
          href={member.linkedin}
          className="absolute top-3 right-3 w-8 h-8 rounded bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-background transition-colors"
          aria-label={`${member.name} on LinkedIn`}
        >
          <LinkedInIcon />
        </a>
      </div>
      <div className="p-6">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-2">
          {member.role}
        </p>
        <h3 className="text-base font-bold text-foreground mb-2 leading-snug">{member.name}</h3>
        <p className="text-sm text-foreground/55 leading-relaxed">{member.bio}</p>
      </div>
    </motion.div>
  );
}

export default function TeamPage() {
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
            className="mb-14"
          >
            <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">
              The people behind HDDP
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
              Built by researchers, for designers.
            </h1>
            <p className="text-base text-foreground/60 max-w-2xl leading-relaxed">
              A small, focused team of designers, researchers, and technologists at HvA who believe health data should be a creative material — not a barrier.
            </p>
          </motion.div>

          {/* Core team */}
          <section className="mb-16">
            <h2 className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-5">
              Core team
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {leadership.map((m, i) => (
                <MemberCard key={m.name} member={m} i={i} />
              ))}
            </div>
          </section>

          {/* Partners */}
          <section className="mb-16">
            <h2 className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-5">
              Partners & collaborators
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {collaborators.map((m, i) => (
                <MemberCard key={m.name} member={m} i={i} />
              ))}
            </div>
          </section>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="rounded-xl border border-border bg-foreground text-background px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-background/40 mb-2">
                Work with us
              </p>
              <p className="text-base font-bold mb-1">Interested in collaborating?</p>
              <p className="text-sm text-background/60 leading-relaxed max-w-lg">
                We're open to partnerships with research groups, design schools, and creative studios exploring biosensor-driven design.
              </p>
            </div>
            <a
              href="mailto:b.yu@hva.nl"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded bg-background text-foreground hover:bg-background/90 transition-colors"
            >
              Get in touch <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
